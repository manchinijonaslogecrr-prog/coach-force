import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import { Dumbbell, User, Calendar, TrendingUp } from "lucide-react";

// =====================
// MOTEUR FORCE & SÉCURITÉ
// =====================
const estimate1RM = (weight, reps) => Math.round(weight * (1 + reps / 30));
const estimate3RM = (oneRM) => Math.round(oneRM * 0.93);

export default function CoachForceMobile() {
  // ---------------------
  // PROFIL
  // ---------------------
  const [profile, setProfile] = useState({
    name: "Utilisateur",
    level: "intermediaire",
    frequency: 3,
  });

  // ---------------------
  // SÉANCE
  // ---------------------
  const [exercise, setExercise] = useState("Squat");
  const [weight, setWeight] = useState(100);
  const [reps, setReps] = useState(5);
  const [rpe, setRpe] = useState(7);

  const [oneRM, setOneRM] = useState(0);
  const [fatigue, setFatigue] = useState(5);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setOneRM(estimate1RM(weight, reps));
  }, [weight, reps]);

  // ---------------------
  // LOGIQUE JOURNALIÈRE
  // ---------------------
  const dailyProgram = () => {
    if (fatigue >= 8 || rpe >= 9) {
      return {
        title: "Séance récupération",
        load: Math.round(oneRM * 0.65),
        note: "Deload automatique • Mouvement propre uniquement",
      };
    }
    return {
      title: "Séance force",
      load: Math.round(oneRM * 0.8),
      note: "RPE cible 7–8 • Stop si vitesse lente",
    };
  };

  const validateSession = () => {
    setHistory([
      ...history,
      { date: new Date().toLocaleDateString(), oneRM },
    ]);
    setFatigue(Math.min(10, Math.max(1, fatigue + (rpe >= 8 ? 1 : -1))));
  };

  const fatigueColor = fatigue < 6 ? "bg-green-500" : fatigue < 8 ? "bg-yellow-500" : "bg-red-500";

  // =====================
  // UI MOBILE-FIRST
  // =====================
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* HEADER */}
      <header className="sticky top-0 z-10 bg-background border-b">
        <div className="p-4 flex items-center gap-2">
          <Dumbbell className="w-6 h-6" />
          <h1 className="text-xl font-bold">Coach Force</h1>
        </div>
      </header>

      {/* CONTENU */}
      <main className="p-4 grid gap-4 max-w-md mx-auto">
        {/* PROGRAMME DU JOUR */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="rounded-2xl shadow">
            <CardContent className="p-4 grid gap-1">
              <p className="text-sm text-muted-foreground">Aujourd’hui</p>
              <p className="text-lg font-semibold">{dailyProgram().title}</p>
              <p className="text-2xl font-bold">{dailyProgram().load} kg</p>
              <p className="text-xs text-muted-foreground">{dailyProgram().note}</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* SAISIE RAPIDE */}
        <Card className="rounded-2xl shadow">
          <CardContent className="p-4 grid gap-3">
            <Input value={exercise} onChange={(e) => setExercise(e.target.value)} placeholder="Exercice" />
            <div className="grid grid-cols-3 gap-2">
              <Input type="number" value={weight} onChange={(e) => setWeight(+e.target.value)} placeholder="kg" />
              <Input type="number" value={reps} onChange={(e) => setReps(+e.target.value)} placeholder="reps" />
              <Input type="number" value={rpe} onChange={(e) => setRpe(+e.target.value)} placeholder="RPE" />
            </div>
            <Button className="w-full" onClick={validateSession}>Valider la séance</Button>
          </CardContent>
        </Card>

        {/* INDICATEURS */}
        <Card className="rounded-2xl shadow">
          <CardContent className="p-4 grid gap-2">
            <p className="font-medium">Indicateurs</p>
            <p>1RM : <strong>{oneRM} kg</strong></p>
            <p>3RM : <strong>{estimate3RM(oneRM)} kg</strong></p>
            <div>
              <p className="text-xs">Fatigue</p>
              <Progress value={fatigue * 10} className={fatigueColor} />
            </div>
          </CardContent>
        </Card>

        {/* PROGRESSION */}
        <Card className="rounded-2xl shadow">
          <CardContent className="p-4">
            <p className="font-medium mb-2">Progression</p>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={history}>
                <XAxis dataKey="date" hide />
                <YAxis hide />
                <Tooltip />
                <Line type="monotone" dataKey="oneRM" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </main>

      {/* NAVIGATION MOBILE */}
      <nav className="fixed bottom-0 left-0 right-0 border-t bg-background">
        <div className="flex justify-around p-2">
          <Button variant="ghost" className="flex flex-col gap-1"><Calendar size={18} />Jour</Button>
          <Button variant="ghost" className="flex flex-col gap-1"><TrendingUp size={18} />Stats</Button>
          <Button variant="ghost" className="flex flex-col gap-1"><User size={18} />Profil</Button>
        </div>
      </nav>
    </div>
  );
}
