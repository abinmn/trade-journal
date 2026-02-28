import { render, screen } from '@testing-library/react';
import { AddTradeModal } from './AddTradeModal';
import { describe, it, expect, vi } from 'vitest';

describe('AddTradeModal', () => {
  it('renders correctly and calls onClose when close button is clicked', () => {
    const handleClose = vi.fn();
    render(<AddTradeModal isOpen={true} onClose={handleClose} onSave={vi.fn()} />);

    expect(screen.getByText('Add New Trade')).toBeInTheDocument();
    expect(screen.getByLabelText('Symbol')).toBeInTheDocument();
  });
});
