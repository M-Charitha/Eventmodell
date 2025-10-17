// import { Component } from '@angular/core';

// import { Router } from '@angular/router';

// import { FormBuilder, FormGroup, Validators } from '@angular/forms';

// import { EventService } from 'src/app/Services/event.service';

// @Component({

//   selector: 'app-event-create',

//   templateUrl: './event-create.component.html',

//   styleUrls: ['./event-create.component.css']

// })

// export class EventCreateComponent {

//   eventForm: FormGroup;

//   loading = false;

//   error = '';

//   success = '';

//   constructor(private fb: FormBuilder, private eventService: EventService, private router: Router) {

//     this.eventForm = this.fb.group({

//       title: ['', Validators.required],

//       description: ['', Validators.required],

//       startDate: ['', Validators.required],

//       endDate: ['', Validators.required],

//       price: [0, [Validators.required, Validators.min(0)]],

//       venue: ['', Validators.required],

//       category: ['', Validators.required],

//       organizerName: ['', Validators.required],

//       capacity: [0, [Validators.required, Validators.min(1)]],

//       image: [null]

//     });

//   }

//   onFileChange(event: any) {

//     const file = event.target.files[0];

//     this.eventForm.patchValue({ image: file });

//   }

//   submit() {

//     if (this.eventForm.invalid) {

//       this.error = 'Please fill all required fields.';

//       return;

//     }

//     this.loading = true;

//     const formData = new FormData();

//     Object.keys(this.eventForm.controls).forEach(key => {

//       formData.append(key, this.eventForm.get(key)?.value);

//     });

//     this.eventService.createAdminEvent(formData).subscribe({

//       next: () => {

//         this.success = 'Event created successfully!';

//         this.router.navigate(['/admin-dashboard']);

//       },

//       error: () => {

//         this.error = 'Failed to create event.';

//         this.loading = false;

//       }

//     });

//   }

// }
 


import { Component } from '@angular/core';

import { Router } from '@angular/router';

import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { EventService } from 'src/app/Services/event.service';

@Component({

  selector: 'app-event-create',

  templateUrl: './event-create.component.html',

  styleUrls: ['./event-create.component.css']

})

export class EventCreateComponent {

  eventForm: FormGroup;

  loading = false;

  error = '';

  success = '';

  imageFile: File | null = null;

  constructor(

    public router: Router, // changed to public

    private eventService: EventService,

    private fb: FormBuilder

  ) {

    this.eventForm = this.fb.group({

      title: ['', Validators.required],

      description: ['', Validators.required],

      startDate: ['', Validators.required],

      endDate: ['', Validators.required],

      price: [0, [Validators.required, Validators.min(0)]],

      venue: ['', Validators.required],

      category: ['', Validators.required],

      organizerName: ['', Validators.required],

      capacity: [0, [Validators.required, Validators.min(1)]],

      image: [null]

    });

  }

  onFileChange(event: any) {

    const file = event.target.files[0];

    this.imageFile = file;

    this.eventForm.patchValue({ image: file });

  }

  submit() {

    if (this.eventForm.invalid) {

      this.error = 'Please fill all required fields.';

      return;

    }

    this.loading = true;

    const formData = new FormData();

    Object.keys(this.eventForm.controls).forEach(key => {

      if (key === 'image') {

        if (this.imageFile) {

          formData.append('image', this.imageFile);

        }

      } else {

        formData.append(key, this.eventForm.get(key)?.value);

      }

    });

    this.eventService.createAdminEvent(formData).subscribe({

      next: () => {

        this.success = 'Event created successfully!';

        setTimeout(() => this.router.navigate(['/admin-dashboard']), 1200);

      },

      error: () => {

        this.error = 'Failed to create event.';

        this.loading = false;

      }

    });

  }

}
 