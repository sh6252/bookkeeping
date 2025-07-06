import express, { Request, Response } from 'express';
import { Customer } from '../models/Customer';
import { asyncHandler } from '../middleware/errorHandler';

const router = express.Router();

// קבלת כל הלקוחות
router.get('/', asyncHandler(async (req: Request, res: Response) => {
  const { page = 1, limit = 10, search } = req.query;
  
  const filter: any = { isActive: true };
  
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { phone: { $regex: search, $options: 'i' } }
    ];
  }

  const customers = await Customer.find(filter)
    .sort({ name: 1 })
    .limit(Number(limit) * 1)
    .skip((Number(page) - 1) * Number(limit));

  const total = await Customer.countDocuments(filter);

  res.json({
    success: true,
    data: {
      customers,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / Number(limit)),
        totalItems: total,
        itemsPerPage: Number(limit)
      }
    }
  });
}));

// יצירת לקוח חדש
router.post('/', asyncHandler(async (req: Request, res: Response) => {
  const customer = new Customer(req.body);
  await customer.save();

  res.status(201).json({
    success: true,
    data: customer,
    message: 'הלקוח נוצר בהצלחה'
  });
}));

// קבלת לקוח ספציפי
router.get('/:id', asyncHandler(async (req: Request, res: Response) => {
  const customer = await Customer.findById(req.params.id);

  if (!customer) {
    return res.status(404).json({
      success: false,
      error: 'לקוח לא נמצא'
    });
  }

  res.json({
    success: true,
    data: customer
  });
}));

// עדכון לקוח
router.put('/:id', asyncHandler(async (req: Request, res: Response) => {
  const customer = await Customer.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!customer) {
    return res.status(404).json({
      success: false,
      error: 'לקוח לא נמצא'
    });
  }

  res.json({
    success: true,
    data: customer,
    message: 'הלקוח עודכן בהצלחה'
  });
}));

// מחיקת לקוח (מחיקה רכה)
router.delete('/:id', asyncHandler(async (req: Request, res: Response) => {
  const customer = await Customer.findByIdAndUpdate(
    req.params.id,
    { isActive: false },
    { new: true }
  );

  if (!customer) {
    return res.status(404).json({
      success: false,
      error: 'לקוח לא נמצא'
    });
  }

  res.json({
    success: true,
    message: 'הלקוח נמחק בהצלחה'
  });
}));

export default router;
