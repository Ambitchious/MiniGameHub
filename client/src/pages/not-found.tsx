import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { GameHeader } from "@/components/GameHeader";
import { Home, Gamepad2 } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <GameHeader />
      
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="mb-8">
            <Gamepad2 className="h-24 w-24 mx-auto text-muted-foreground/50 mb-4" />
            <h1 className="font-game text-4xl mb-4">404</h1>
            <p className="text-xl text-muted-foreground mb-2">Page Not Found</p>
            <p className="text-muted-foreground">
              Looks like this game doesn't exist... yet!
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/">
              <Button data-testid="button-go-home">
                <Home className="mr-2 h-4 w-4" />
                Go Home
              </Button>
            </Link>
            <Link href="/play">
              <Button variant="outline" data-testid="button-play-simon">
                <Gamepad2 className="mr-2 h-4 w-4" />
                Play Simon
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
