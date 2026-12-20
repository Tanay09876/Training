public class Main {
    static int subarray(int[]arr , int k){
        int res = 0;
        for (int i = 0 ; i< arr.length; i++){
            int sum = 0;
            for (int j = i ; j< arr.length; j++){
                sum +=arr[j];
                
               if (sum == k){
                   int sublen = j - i + 1;
                   res = Math.max(res, sublen);
                
            } 
            }
            
        }
        return res;
    }
    public static void main(String[] args){
        int[] arr = {10,2,3,7,5,2,33,1};
        int k = 25;
        System.out.print("Output" + subarray(arr, k) );
    }
}

// import java.util.Arrays;

// class Main {

//     static int secondLargest(int[] arr) {
//         int n = arr.length;
//         int largest = Integer.MIN_VALUE;
//         int second = Integer.MIN_VALUE;

//         for (int i = 0; i < n; i++) {
//             if (arr[i] > largest) {
//                 second = largest;
//                 largest = arr[i];
//             } else if (arr[i] > second && arr[i] != largest) {
//                 second = arr[i];
//             }
//         }

//         return second;
//     }

//     public static void main(String[] args) {
//         int[] arr = {12, 23, 45, 78, 56, 98, 12};
//         System.out.println("Second largest element: " + secondLargest(arr));
//     }
// }


/*Second code */

/*
 // Online Java Compiler
// Use this editor to write, compile and run your Java code online
import java.util.Arrays;
class Main {
    public static void main(int arr[], int n) {
        boolean visited[] = new boolean[n];
        Arrays.fill(visited,false);
        for(int i =0; i<n; i++){
            if(visited[i] == true)
            continue ;
            int count = 1;
            for(int j=i+1; j<n; j++){
                if(arr[i] == arr[j]){
                    visited[j] =  true;
                    count++;
                }
            }
            System.out.println(arr[i]+ "" + count);
            
        }
        }
  public static void main(String []args)
{
    int arr[] = new int[]{ 1,2,2,3,1,4,2 };
    int n = arr.length;
    main(arr, n);
}
} 
 */