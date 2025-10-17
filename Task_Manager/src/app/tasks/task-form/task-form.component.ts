import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Task, TaskService } from '../../services/task.service';
import { TaskPriority } from '../../models/task-priority.enum';
import { CustomValidators } from '../../shared/validators/custom-validators';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css'],
  standalone: false
})
export class TaskFormComponent implements OnInit {
  task: Task = {
    id: 0,
    title: '',
    description: '',
    dueDate: '',
    priority: TaskPriority.Medium,
    createdBy: '',
    createdAt: ''
  };

  editMode = false;
  taskPriority = TaskPriority;
  priorityOptions = Object.values(TaskPriority);

  validationMsg = ''; // for error display

  constructor(
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const editId = this.route.snapshot.queryParams['editId'];
    if (editId) {
      const found = this.taskService.getTaskById(Number(editId));
      if (found) {
        this.task = { ...found };
        this.editMode = true;
      }
    }
  }

  saveTask(): void {
    this.validationMsg = '';

    // ✅ Validate due date using shared validator
    if (!CustomValidators.isFutureOrToday(this.task.dueDate)) {
      this.validationMsg = 'Due date cannot be in the past.';
      return;
    }

    // ✅ Proceed with add/update
    if (this.editMode) {
      this.taskService.updateTask(this.task);
    } else {
      this.taskService.addTask(this.task);
    }

    this.router.navigate(['/tasks']);
  }
}
