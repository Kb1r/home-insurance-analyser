import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Room } from '../../services/api.service';
import { RoomCardComponent } from '../room-card/room-card.component';

@Component({
  selector: 'app-room-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RoomCardComponent],
  templateUrl: './room-list.component.html'
})
export class RoomListComponent implements OnInit {
  rooms: Room[] = [];
  newRoomName = '';
  loading = true;

  presetRooms = ['Living Room', 'Bedroom', 'Kitchen', 'Bathroom',
                  'Home Office', 'Garage', 'Dining Room', 'Garden'];

  constructor(private api: ApiService) {}

  ngOnInit() { this.loadRooms(); }

  loadRooms() {
    this.loading = true;
    this.api.getRooms().subscribe({
      next: (rooms) => {
        this.rooms = [...rooms];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  addRoom(name: string) {
    if (!name.trim()) return;
    this.api.createRoom(name.trim()).subscribe({
      next: () => {
        this.newRoomName = '';
        this.loadRooms();
      },
      error: (err) => console.error('Failed to create room', err)
    });
  }

  deleteRoom(id: number) {
    this.api.deleteRoom(id).subscribe({
      next: () => this.loadRooms(),
      error: (err) => console.error('Failed to delete room', err)
    });
  }

  onRoomUpdated() { this.loadRooms(); }
}