import { Card, CardContent, CardHeader } from '@/components/ui/card';

export function CardSkeleton() {
  return (
    <Card className="overflow-hidden border border-border/50 bg-card/60 backdrop-blur-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="h-4 w-24 rounded bg-muted animate-pulse" />
        <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
      </CardHeader>
      <CardContent>
        <div className="h-8 w-32 rounded bg-muted animate-pulse mb-2" />
        <div className="h-3 w-40 rounded bg-muted animate-pulse" />
      </CardContent>
    </Card>
  );
}

export function ChartSkeleton() {
  return (
    <Card className="border border-border/50 bg-card/60 backdrop-blur-md p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <div className="h-5 w-40 rounded bg-muted animate-pulse mb-2" />
          <div className="h-3 w-64 rounded bg-muted animate-pulse" />
        </div>
        <div className="flex space-x-2">
          <div className="h-8 w-16 rounded bg-muted animate-pulse" />
          <div className="h-8 w-16 rounded bg-muted animate-pulse" />
        </div>
      </div>
      <div className="h-[300px] w-full flex items-end justify-between pt-6 space-x-2">
        <div className="bg-muted w-full rounded-t animate-pulse h-[30%]" />
        <div className="bg-muted w-full rounded-t animate-pulse h-[60%]" />
        <div className="bg-muted w-full rounded-t animate-pulse h-[45%]" />
        <div className="bg-muted w-full rounded-t animate-pulse h-[75%]" />
        <div className="bg-muted w-full rounded-t animate-pulse h-[50%]" />
        <div className="bg-muted w-full rounded-t animate-pulse h-[90%]" />
        <div className="bg-muted w-full rounded-t animate-pulse h-[70%]" />
      </div>
    </Card>
  );
}

export function TableSkeleton({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div className="rounded-md border border-border/50 bg-card/60 backdrop-blur-md overflow-hidden">
      <div className="border-b border-border/50 p-4 bg-muted/20">
        <div className="h-6 w-48 rounded bg-muted animate-pulse" />
      </div>
      <div className="p-4 space-y-4">
        {Array.from({ length: rows }).map((_, rIndex) => (
          <div key={rIndex} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
            {Array.from({ length: cols }).map((_, cIndex) => (
              <div
                key={cIndex}
                className="h-4 rounded bg-muted animate-pulse"
                style={{
                  width: cIndex === 0 ? '120px' : cIndex === cols - 1 ? '80px' : '150px',
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
