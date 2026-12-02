import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import { techStackCategories } from '@/data/experience';

/** Categorized Core Engineering Stack matrix covering Frontend, Backend, Databases, and DevOps. */
const TechStack = () => {
  return (
    <section
      id="tech-stack"
      className="relative z-10 border-t border-white/10 bg-primary/90 py-16 xl:py-20"
    >
      <div className="container mx-auto">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Architecture & Tooling
          </p>
          <h2 className="h2 mb-0 mt-2">
            Core Engineering <span className="text-accent">Stack</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {techStackCategories.map((category) => (
            <Card
              key={category.id}
              className="border-slate-200/15 bg-white/5 text-white dark:border-slate-800 dark:bg-slate-950/75"
            >
              <CardHeader>
                <CardTitle className="text-lg text-white">
                  {category.title}
                </CardTitle>
                <CardDescription className="text-white/60 dark:text-slate-400">
                  {category.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {category.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.name}
                        className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 transition-colors hover:border-accent/40 dark:border-slate-800"
                      >
                        <Icon
                          className="h-5 w-5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-white">
                            {item.name}
                          </div>
                          <div className="truncate font-mono text-xs text-white/70">
                            {item.detail}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
