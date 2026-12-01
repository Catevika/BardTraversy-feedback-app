import { createContext } from 'react';
import type { ContextValue } from '../types/types';

export const FeedbackContext = createContext<ContextValue | undefined>(undefined);
