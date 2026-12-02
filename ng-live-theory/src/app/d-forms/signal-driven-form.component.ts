import { Component, effect, signal } from '@angular/core';
import { FormField, form, minLength, required } from '@angular/forms/signals';
import { SharedModule } from '../shared/shared.module';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-signal-driven-form',
  imports: [FormField, SharedModule, JsonPipe],
  template: `
    <app-source-file path="app/d-forms/signal-driven-form.component.ts" />
    <h2 class="is-3">🆕 Signal driven forms</h2>
    <form (submit)="handleFormSubmit($event)" novalidate>
      <fieldset class="field ">
        <label>
          Name:
          <input
            [class]="[
              'input',
              sampleForm.name().invalid() && sampleForm.name().touched() ? 'is-danger' : '',
            ]"
            [formField]="sampleForm.name"
          />
        </label>
        @if (sampleForm.name().invalid() && sampleForm.name().touched()) {
          <p class="help is-danger">
            @for (error of sampleForm.name().errors(); track error) {
              <span>{{ error.message }}</span>
            }
          </p>
        }
      </fieldset>
      <fieldset class="field">
        <label>
          Post:
          <textarea
            [class]="[
              'textarea',
              sampleForm.post().invalid() && sampleForm.post().touched() ? 'is-danger' : '',
            ]"
            [formField]="sampleForm.post"
          ></textarea>
        </label>
        @if (sampleForm.post().invalid() && sampleForm.post().touched()) {
          <p class="help is-danger">
            @for (error of sampleForm.post().errors(); track error) {
              <span>{{ error.message }}</span>
            }
          </p>
        }
      </fieldset>
      <fieldset style="text-align: right">
        <button class="button is-primary" type="submit">Wyślij formularz</button>
      </fieldset>
      @if (sampleForm().invalid() && errorMessage()) {
        <div class="notification is-danger mt-3">
          {{ errorMessage() }}
        </div>
      }

      <pre>
        {{ formModel() | json }}
      </pre>
    </form>
  `,
})
export class SignalDrivenFormComponent {
  // https://angular.dev/essentials/signal-forms

  protected readonly errorMessage = signal('');
  protected readonly formModel = signal({
    name: '',
    post: '',
  });
  protected readonly sampleForm = form(
    this.formModel,
    (model) => {
      // pole "name" jest wymagane:
      required(model.name, { message: 'to pole jest wymagane' });
      // pole "post" musi mieć 20 znaków, ale zauważ, że nie jest wymagane:
      minLength(model.post, 20, { message: 'min. 20 znaków' });
    },
    {
      submission: {
        action: async (value) => {
          console.log(value);
        },
      },
    },
  );

  effectInifiniteLoop = effect(() => {
    console.log('oh no!');
    // this.formModel.set({ ...this.formModel() });
  });

  handleFormSubmit(event: Event): void {
    event.preventDefault();

    if (this.sampleForm().invalid()) {
      // nie ma markAllAsTouched jeszcze...
      // this.sampleForm().markAsTouched();
      this.sampleForm.name().markAsTouched();
      this.sampleForm.post().markAsTouched();
      this.errorMessage.set('Popraw błędy w formularzu !');
      return;
    }
    alert(JSON.stringify(this.formModel()));
  }
}
