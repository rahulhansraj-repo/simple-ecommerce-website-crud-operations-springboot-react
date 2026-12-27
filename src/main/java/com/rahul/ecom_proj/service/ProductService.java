package com.rahul.ecom_proj.service;

import com.rahul.ecom_proj.model.Product;
import com.rahul.ecom_proj.repo.ProductRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepo repo;

    public List<Product> getAllProducts() {
        return repo.findAll();
    }

    public Product getProduct(int id) {
        return repo.findById(id).orElse(null);
    }

    public Product addProduct(Product product) {
        return repo.save(product);
    }

    public Product updateProduct(int id, Product product) {
        product.setId(id);
        return repo.save(product);
    }

    public void deleteProduct(int id) {
        repo.deleteById(id);
    }

}
