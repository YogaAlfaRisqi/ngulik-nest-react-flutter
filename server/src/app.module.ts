import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CatalogModule } from './module/catalog/catalog.module.js';
import { CatalogService } from './modules/catalog/catalog.service.js';
import { InventoryService } from './modules/inventory/inventory.service';
import { CatalogController } from './modules/catalog/catalog.controller';
import { CatalogModule } from './modules/catalog/catalog.module';
import { InventoryModule } from './modules/inventory/inventory.module';

@Module({
  imports: [CatalogModule, InventoryModule],
  controllers: [AppController, CatalogController],
  providers: [AppService, CatalogService, InventoryService],
})
export class AppModule {}
