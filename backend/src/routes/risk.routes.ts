import { Router, Request, Response } from 'express';
import { calculateRisk } from '../services/riskCalculator';

const router = Router();

interface RiskCalculationRequest {
  startAddress: string;
  endAddress: string;
  journeyDateTime: string;
}

router.post('/calculate-risk', async (req: Request<{}, {}, RiskCalculationRequest>, res: Response) => {
  try {
    const { startAddress, endAddress, journeyDateTime } = req.body;

    if (!startAddress || !endAddress || !journeyDateTime) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['startAddress', 'endAddress', 'journeyDateTime']
      });
    }

    const result = await calculateRisk(startAddress, endAddress, new Date(journeyDateTime));

    res.json(result);
  } catch (error) {
    console.error('Error calculating risk:', error);
    res.status(500).json({
      error: 'Failed to calculate risk',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export { router as riskRoutes };