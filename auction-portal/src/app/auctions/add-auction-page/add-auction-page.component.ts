import { Component, computed, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, required, min, max } from '@angular/forms/signals';
import { AuctionItem } from '../auction-item';
import { AuctionsResourceService } from '../auctions-resource.service';
import { HttpErrorResponse } from '@angular/common/http';

/* 
interface AuctionModel {
  title: AuctionItem['title'];
  imgId: number;
  price: AuctionItem['price'];
  description: string;
} 
*/

type AuctionModel = Pick<AuctionItem, 'title' | 'price'> & { imgId: number; description: string };

@Component({
  imports: [FormRoot, FormField],
  styles: ``,
  template: `
    <section class="mt-2 row">
      <div class="col-6">
        <img class="img-thumbnail" alt="Podgląd fotografii" [src]="imgUrl()" />
      </div>
      <div class="col-6">
        <form [formRoot]="auctionForm">
          <div class="form-group">
            @let title = auctionForm.title();
            <label for="auctionTitle">Nazwa aukcji</label>
            <div class="input-group mb-3">
              <div class="input-group-prepend">
                <span class="input-group-text"> 📝 </span>
              </div>
              <input
                id="auctionTitle"
                type="text"
                [formField]="auctionForm.title"
                class="form-control"
                [class.is-invalid]="title.touched() && title.invalid()"
              />
              @for (error of title.errors(); track error.kind) {
                <div class="invalid-feedback">{{ error.message }}</div>
              }
            </div>
          </div>
          <div class="form-group">
            <label for="auctionPrice">Cena aukcji</label>
            <div class="input-group mb-3">
              <div class="input-group-prepend">
                <span class="input-group-text"> 💲 </span>
              </div>
              <input
                id="auctionPrice"
                type="number"
                [formField]="auctionForm.price"
                class="form-control"
              />
            </div>
          </div>

          <div class="form-group">
            <label for="img">Zdjecie</label>
            <div class="input-group mb-3">
              @let imgId = auctionForm.imgId();
              <div class="input-group-prepend">
                <span class="input-group-text"> 📸 </span>
              </div>
              <input
                id="img"
                type="number"
                [formField]="auctionForm.imgId"
                class="form-control"
                [class.is-invalid]="imgId.touched() && imgId.invalid()"
              />
              @for (error of imgId.errors(); track error.kind) {
                @if (error.kind === 'min') {
                  <div class="invalid-feedback">Minimalna wartość to {{ $any(error).min }}</div>
                } @else {
                  <div class="invalid-feedback">{{ error.message }}</div>
                }
              }
            </div>
          </div>

          <div class="form-group">
            <label for="auctionDescription">Szczegółowy opis</label>
            <div class="input-group mb-3">
              <textarea
                id="auctionDescription"
                rows="5"
                class="form-control"
                [formField]="auctionForm.description"
              ></textarea>
            </div>
          </div>
          <div class="d-flex justify-content-end">
            <button
              class="btn btn-primary"
              [style.opacity]="auctionForm().invalid() ? 0.7 : 1"
              type="submit"
            >
              Dodaj aukcję
            </button>
          </div>
        </form>
      </div>
    </section>
  `,
})
export class AddAuctionPageComponent {
  auctionFormModel = signal<AuctionModel>({ title: '', imgId: 12, price: 0, description: '' });

  auctionResource = inject(AuctionsResourceService);

  imgUrl = computed(() => `https://picsum.photos/id/${this.auctionFormModel().imgId}/600/600`);

  auctionForm = form(
    this.auctionFormModel,
    (schema) => {
      required(schema.title, { message: 'Pole jest wymagane' });
      min(schema.imgId, 1);
      max(schema.imgId, 1084, { message: 'Maks możliwy to: 1084' });
    },
    {
      submission: {
        action: async () => {
          // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring
          const { title, price, description } = this.auctionFormModel();

          // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer#property_definitions
          this.auctionResource.add({ title, price, description, imgUrl: this.imgUrl() }).subscribe({
            // https://rxjs.dev/guide/overview
            next: (auction: AuctionItem) => {
              console.log('DODANE!', auction);
              this.auctionFormModel.set({ title: '', imgId: 12, price: 0, description: '' });
              this.auctionForm().reset();
            },
            error: (error: HttpErrorResponse) => {
              console.log(error);
            },
          });
        },
      },
    },
  );
}
