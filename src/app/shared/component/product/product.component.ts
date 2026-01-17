import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { Iproducts } from '../../models/product';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
wishlist: Iproducts[] = [];
  product!: Iproducts;
  productId!: string;

  // NEW: selected image for main display
  selectedImage!: string;

  constructor(
    private route: ActivatedRoute,
    private _productService: ProductsService,
    private _cartservice:CartService
  ) {}

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id')!;
    this.getProduct();
  }

  getProduct(): void {
    this._productService.fetchProductById(this.productId)
      .subscribe({
        next: (res) => {
          this.product = res;

          // Set first image as default selected image
          if (this.product.images && this.product.images.length > 0) {
            this.selectedImage = this.product.images[0];
          }

          console.log(this.product);
        },
        error: (err) => console.log(err)
      });
  }

  // NEW: change main image when thumbnail clicked
  changeImage(img: string) {
    this.selectedImage = img;
  }

  // CART
  addToCart() {
    this._cartservice.addToCart(this.product);
    alert('Product added to cart!');
  }

  // WISHLIST
  toggleWishlist(product: Iproducts) {
    const index = this.wishlist.findIndex(item => item.variations[0].asin === product.variations[0].asin);
    if (index > -1) {
      this.wishlist.splice(index, 1);
      alert('Removed from wishlist!');
    } else {
      this.wishlist.push(product);
      alert('Added to wishlist!');
    }
  }

  isInWishlist(product: Iproducts) {
    return this.wishlist.some(item => item.variations[0].asin === product.variations[0].asin);
  }
}

