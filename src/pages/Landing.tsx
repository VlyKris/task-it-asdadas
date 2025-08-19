import { AuthButton } from "@/components/auth/AuthButton";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Target, Zap } from "lucide-react";

export default function Landing() {
  const features = [
    {
      icon: Target,
      title: "Stay Organized",
      description: "Keep track of all your tasks in one clean, intuitive interface.",
    },
    {
      icon: CheckCircle2,
      title: "Track Progress",
      description: "Monitor your productivity with visual progress indicators.",
    },
    {
      icon: Clock,
      title: "Never Miss Deadlines",
      description: "Set due dates and get notified about upcoming tasks.",
    },
    {
      icon: Zap,
      title: "Boost Productivity",
      description: "Prioritize tasks and focus on what matters most.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/40">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-4 py-6 flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">TodoFlow</span>
        </div>
        <AuthButton />
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="container mx-auto px-4 py-20 text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-foreground to-muted-foreground mb-6 tracking-tight">
          Organize Your Chaos,
          <br />
          <span className="text-primary">Flow with Purpose</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          TodoFlow is your futuristic command center for productivity.
          Harness the flow, conquer your tasks, and transcend the mundane.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <AuthButton
            trigger={
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="px-8 py-3 text-lg bg-primary hover:bg-primary/90 text-primary-foreground">
                  Enter the Flow
                </Button>
              </motion.div>
            }
          />
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="outline" size="lg" className="px-8 py-3 text-lg border-border hover:bg-primary/10 hover:text-primary">
              Discover More
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="container mx-auto px-4 py-20"
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Upgrade Your Workflow
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Features forged in the future for ultimate efficiency.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="text-center p-6 rounded-xl bg-card/60 border border-border hover:border-primary/70 transition-all hover:scale-105"
            >
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="bg-primary/20 py-20"
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Transcend?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join the elite who command their day with TodoFlow.
          </p>
          <AuthButton
            trigger={
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="default" className="px-8 py-3 text-lg bg-primary hover:bg-primary/90 text-primary-foreground">
                  Start Your Ascension
                </Button>
              </motion.div>
            }
          />
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-background/50 border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
              <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">TodoFlow</span>
          </div>
          <p className="text-muted-foreground">
            © 2024 TodoFlow. Forged in the fires of productivity.
          </p>
        </div>
      </footer>
    </div>
  );
}