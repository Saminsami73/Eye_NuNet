// Standalone runnable version of the C++ loop hidden inside the Eye NuNet emoji.
// Compile: g++ -std=c++17 -O2 examples/eye_neuron.cpp -o eye_neuron
// Run:     ./eye_neuron

#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

using std::vector;

vector<float> X = {
    0, 0, 1, 1,
    1, 1, 1, 1,
    1, 0, 1, 1,
    0, 1, 1, 0
};

vector<float> y = {0, 1, 1, 0};
vector<float> W = {0.2f, -0.3f, 0.1f, -0.15f};

vector<float> dot(const vector<float>& a, const vector<float>& b, int rowsA, int colsA, int colsB) {
    vector<float> out(rowsA * colsB, 0.0f);
    for (int r = 0; r < rowsA; ++r) {
        for (int c = 0; c < colsB; ++c) {
            float sum = 0.0f;
            for (int k = 0; k < colsA; ++k) {
                sum += a[r * colsA + k] * b[k * colsB + c];
            }
            out[r * colsB + c] = sum;
        }
    }
    return out;
}

vector<float> transpose(const float* m, int rows, int cols) {
    vector<float> out(rows * cols, 0.0f);
    for (int r = 0; r < rows; ++r) {
        for (int c = 0; c < cols; ++c) {
            out[c * rows + r] = m[r * cols + c];
        }
    }
    return out;
}

vector<float> sigmoid(const vector<float>& v) {
    vector<float> out(v.size());
    for (size_t i = 0; i < v.size(); ++i) {
        out[i] = 1.0f / (1.0f + std::exp(-v[i]));
    }
    return out;
}

vector<float> sigmoid_d(const vector<float>& s) {
    vector<float> out(s.size());
    for (size_t i = 0; i < s.size(); ++i) {
        out[i] = s[i] * (1.0f - s[i]);
    }
    return out;
}

vector<float> operator-(const vector<float>& a, const vector<float>& b) {
    vector<float> out(a.size());
    for (size_t i = 0; i < a.size(); ++i) out[i] = a[i] - b[i];
    return out;
}

vector<float> operator+(const vector<float>& a, const vector<float>& b) {
    vector<float> out(a.size());
    for (size_t i = 0; i < a.size(); ++i) out[i] = a[i] + b[i];
    return out;
}

vector<float> operator*(const vector<float>& a, const vector<float>& b) {
    vector<float> out(a.size());
    for (size_t i = 0; i < a.size(); ++i) out[i] = a[i] * b[i];
    return out;
}

int main(int argc, const char * argv[]) {
    (void)argc;
    (void)argv;

    for (unsigned i = 0; i != 50; ++i) {
        vector<float> d = sigmoid(dot(X, W, 4, 4, 1));
        vector<float> d_1 = y - d;
        vector<float> d_2 = d_1 * sigmoid_d(d);
        vector<float> W_sam = dot(transpose(&X[0], 4, 4), d_2, 4, 4, 1);
        W = W + W_sam;
    }

    vector<float> final_out = sigmoid(dot(X, W, 4, 4, 1));
    std::cout << std::fixed << std::setprecision(4);
    std::cout << "Learned weights: ";
    for (float w : W) std::cout << w << " ";
    std::cout << "\nPredictions vs targets:\n";
    for (size_t i = 0; i < final_out.size(); ++i) {
        std::cout << "  sample " << i << ": " << final_out[i]
                  << " (target " << y[i] << ")\n";
    }
    return 0;
}
