from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import pandas as pd
from joblib import load

app = Flask(__name__)
CORS(app)

# Load the pickle model file
with open('RandomForestClassifierModel', 'rb') as pickle_file:
    loaded_model = pickle.load(pickle_file)


@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json(force=True)
        input_file_data = np.array([])
        print(data)
        for i in data.keys():
            if(data[i]==''):
                data[i]=0            
            input_file_data = np.append(input_file_data, float(data[i]))


        input_file_data_reshaped = input_file_data.reshape(1, -1)

        predictions = loaded_model.predict(input_file_data_reshaped)
        print(predictions)
        return jsonify({'predictions': predictions.tolist()})
    except Exception as e:
        return jsonify({'error': str(e)})

if __name__ == '__main__':
    app.run(debug=True)








