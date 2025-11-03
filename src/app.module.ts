import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductModule } from './product/product.module';
import { UserModule } from './user/user.module';
import { SaleModule } from './sale/sale.module';
import { InvoiceModule } from './invoice/invoice.module';

@Module({
  imports: [ProductModule, UserModule, SaleModule, InvoiceModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
