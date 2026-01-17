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
    this.fetchAllData(); 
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

// import { Component, OnInit } from '@angular/core';
// import { ProductsService } from '../../services/products.service';
// import { Iproducts } from '../../models/product';

// @Component({
//   selector: 'app-dashboard',
//   templateUrl: './dashboard.component.html',
//   styleUrls: ['./dashboard.component.scss'],
// })
// export class DashboardComponent implements OnInit {
//   products: Iproducts[] = [];
  

//   // Banner carousel options
//   bannerCarouselOptions = {
//     loop: true,
//     margin: 10,
//     nav: true,
//     dots: true,
//     items: 1,
//     navText: ['‹', '›'],
//     autoplay: true,
//     autoplayTimeout: 4000,
//     autoplayHoverPause: true,
//   };

//   constructor(private productService: ProductsService) {}

//   ngOnInit(): void {
//     this.fetchAllData();
//   }

//   fetchAllData(): void {
//     this.productService.fetchproducts().subscribe({
//       next: (res) => {
//         this.products = res;
//         console.log('Products loaded:', this.products);
//       },
//       error: (err) => console.error(err),
//     });
//   }

//   toggleWishlist(product: Iproducts): void {
//     product.isWishlisted = !product.isWishlisted;
//   }
// }
