# Classifier simulation

The prior project used an ESP32, an Edge Impulse workflow, and C++ to classify
sensor readings. This reconstruction uses three normalized synthetic features
and one centroid per class. Euclidean distance ranks the centroids and a
distance above 0.30 returns an unknown classification.

The demo illustrates feature preparation, inference, and unknown rejection.
The labels are fictional signal patterns. The training inputs, threshold, and
results provide no evidence of real sensor accuracy or deployment readiness.
