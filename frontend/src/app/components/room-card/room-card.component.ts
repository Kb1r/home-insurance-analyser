import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Room } from '../../services/api.service';
import { debounceTime, distinctUntilChanged, Subject, switchMap } from 'rxjs';

@Component({
  selector: 'app-room-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './room-card.component.html'
})
export class RoomCardComponent implements OnInit {
  @Input() room!: Room;
  @Output() roomDeleted = new EventEmitter<number>();
  @Output() itemChanged = new EventEmitter<void>();

  newItemName = '';
  newItemQty = 1;
  newItemValue = 0;
  isExpanded = true;
  priceLookupLoading = false;
  priceFound = false;

  private nameInput$ = new Subject<string>();

  constructor(private api: ApiService) {}

  ngOnInit() {
    // Auto price lookup as user types item name
    this.nameInput$.pipe(
      debounceTime(600),
      distinctUntilChanged(),
      switchMap(name => {
        if (name.length < 3) return [];
        this.priceLookupLoading = true;
        return this.api.suggestPrice(name);
      })
    ).subscribe({
      next: (result) => {
        this.priceLookupLoading = false;
        if (result.found && result.suggested_price) {
          this.newItemValue = result.suggested_price;
          this.priceFound = true;
          setTimeout(() => this.priceFound = false, 3000);
        }
      },
      error: () => { this.priceLookupLoading = false; }
    });
  }

  onItemNameChange(name: string) {
    this.nameInput$.next(name);
  }

  addItem() {
    if (!this.newItemName.trim() || this.newItemValue <= 0) return;
    this.api.createItem(this.room.id, {
      name: this.newItemName.trim(),
      quantity: this.newItemQty,
      estimated_value: this.newItemValue
    }).subscribe(() => {
      this.newItemName = '';
      this.newItemQty = 1;
      this.newItemValue = 0;
      this.itemChanged.emit();
    });
  }

  deleteItem(itemId: number) {
    this.api.deleteItem(itemId).subscribe(() => this.itemChanged.emit());
  }

  formatCurrency(val: number): string {
    return '£' + val.toLocaleString('en-GB', { minimumFractionDigits: 2 });
  }
}