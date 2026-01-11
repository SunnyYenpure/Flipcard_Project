import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { Iproducts } from '../../models/product';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {

  products: Iproducts[] = [];

  constructor(private productService: ProductsService) {}

  ngOnInit(): void {
    this.fetchAllData(); // ✅ CALL HERE
  }

  fetchAllData(): void {
    this.productService.fetchproducts().subscribe({
      next: (res) => {
        this.products = res;
        console.log(res);
      },
      error: (err) => console.log(err),
    });
  }

  toggleWishlist(product: Iproducts): void {
    product.isWishlisted = !product.isWishlisted;
  }
}
