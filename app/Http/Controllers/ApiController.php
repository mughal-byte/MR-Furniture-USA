<?php

namespace App\Http\Controllers;

use App\Models\Questions;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class ApiController extends Controller
{
    public function getAnswer(Request $request)
    {
        $params = [
            'client_id' => 'mrf_products_io_v1',  // Ensure client_id is included
            'query' => $request->input('query')
        ];

        try {
            // Use `post` method and send parameters as form data
            $response = Http::asForm()->post('http://92.204.40.171:8080/api/get_answer/', $params);

            if ($response->successful()) {
                return response()->json($response->json());
            }

            // Log error details if the response is unsuccessful
            \Log::error('Failed to fetch data from external API', [
                'status' => $response->status(),
                'body' => $response->body()
            ]);
            return response()->json(['error' => 'Unable to fetch data'], $response->status());

        } catch (\Exception $e) {
            // Log exception details
            \Log::error('Error fetching data from external API', ['message' => $e->getMessage()]);
            return response()->json(['error' => 'Unable to fetch data due to an exception'], 500);
        }
    }

}
