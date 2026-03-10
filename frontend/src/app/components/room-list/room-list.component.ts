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
    this.api.getRooms().subscribe(rooms => {
      this.rooms = rooms;
      this.loading = false;
    });
  }

  addRoom(name: string) {
    if (!name.trim()) return;
    this.api.createRoom(name.trim()).subscribe(() => {
      this.newRoomName = '';
      this.loadRooms();
    });
  }

  deleteRoom(id: number) {
    this.api.deleteRoom(id).subscribe(() => this.loadRooms());
  }

  onRoomUpdated() { this.loadRooms(); }
}