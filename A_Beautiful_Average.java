import java.util.Arrays;
import java.util.Scanner;

public class A_Beautiful_Average {
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        int t=sc.nextInt();
        int n;
        int[] arr = null;
        while(t-->0) {
            n=sc.nextInt();
            arr=new int[n];
        for(int i=0;i<n;i++){
            arr[i]=sc.nextInt();
        }
    }
        System.out.println(beautifulAverage(arr));
    }

    public static int beautifulAverage(int[] arr) {
        Arrays.sort(arr);
        int n=arr.length;
        int max=Integer.MIN_VALUE;
        int sum=0;
        int avg=0;
        for(int i=n-1;i>=0;i--) {
            for(int j=i-1;j>=0;j--) {
                sum=arr[i]+arr[j];
                avg=sum/i-j+1;
                if(max<avg) {
                    max=Math.max(max,avg);
                }
            }
        }
        return avg;
    }
}