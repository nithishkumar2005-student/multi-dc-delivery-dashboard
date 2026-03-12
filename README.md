# 🚀 Production-Ready Enterprise Multi-Distribution Center Delivery Dashboard

## 📌 Overview

This project is a **production-ready enterprise logistics operations dashboard** built using the **Bolt (vibe coding platform)**. It visualizes real-world delivery operations across multiple Distribution Centers (DCs) using pallet-based JSON data and transforms it into an interactive operational control dashboard.

The focus of this project was to build something that feels like a **real enterprise logistics system**, not a student demo — with scalable architecture, clean UI/UX, and high performance for large datasets.

---

## 🎯 Key Features

### 📊 Enterprise Dashboard Experience

* Multi‑Distribution Center scalable architecture
* Clean, modern enterprise UI/UX design
* Wide layout with strong spacing hierarchy
* Smooth rendering with large datasets

### ⚙️ Data Engineering Focus

* Dynamic JSON ingestion (dc1.json → dc100.json)
* Pallet → SKU flattening logic
* Header + detail data merging
* Global duplicate validation:

  * unique `reference_number`
  * unique `upc`

### 🔍 Smart Filtering System

* Customer-based dropdown filter
* Dependent Distribution Center filter
* Real-time data updates

### 📦 Operations Table (Enterprise Style)

* Sticky headers
* Smooth scroll navigation
* Alternating row styling
* Hover interactions
* Clean typography + spacing

### 📈 Operational Insights

* Summary cards:

  * Total SKUs
  * Total Weight
  * Total Orders

### 📤 Export Support

* Export filtered operational data to Excel

---

## 🗂️ Project Structure

```
src/
 ├ data/
 │   ├ dc1.json
 │   ├ dc2.json
 │   └ ...
 ├ data_loader.py
 ├ validators.py
 ├ ui/
 │   ├ filters.py
 │   ├ table.py
 │   └ cards.py
 └ app.py
```

---

## 📂 Data Structure Used

Each DC file follows this format:

```
{
 "pallet": [
   {
     "header": {...},
     "detail": [{... SKU rows ...}]
   }
 ],
 "meta": {...}
}
```

### Transformation Logic

The system:

1. Loads all DC JSON files dynamically
2. Loops through pallet arrays
3. Merges header data with each SKU row
4. Builds a flattened operational dataset

---

## ⚡ Performance Optimization

* Cached data loading strategy
* Optimized dataframe creation
* Efficient rendering for large-scale operations data

---

## 🧠 What I Learned

Through this project, I strengthened my understanding of:

* Scalable data workflows
* Enterprise dashboard architecture
* Logistics operations visualization
* Performance-focused UI engineering

---

## 🔗 Live Demo

👉 https://enterprise-multi-dc-n1v1.bolt.host/

## 🔗 GitHub Repository

👉 https://github.com/nithishkumar2005-student/multi-dc-delivery-dashboard

---

## 📌 Future Improvements

* Real-time data streaming integration
* Advanced analytics layer
* Role-based access control
* Deployment with production infra

---

## 👨‍💻 Author

**Nitish Kumar**
Aspiring AI/ML Engineer | Data Science | Generative AI

---

## ⭐ If you like this project

Consider giving it a ⭐ on GitHub!
