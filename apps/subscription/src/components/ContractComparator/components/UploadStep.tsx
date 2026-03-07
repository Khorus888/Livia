"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import {
  X,
  Upload,
  Camera,
  FileText,
  Check,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface UploadStepProps {
  files: File[];
  onAddFiles: (newFiles: FileList | File[]) => void;
  onRemoveFile: (index: number) => void;
  onStartAnalysis: () => void;
  offerShortName: string;
}

export default function UploadStep({
  files,
  onAddFiles,
  onRemoveFile,
  onStartAnalysis,
  offerShortName,
}: UploadStepProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files.length) onAddFiles(e.dataTransfer.files);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Explication */}
      <div>
        <h3 className="text-[15px] font-bold text-text-primary mb-2">
          Envoyez votre contrat actuel
        </h3>
        <p className="text-[13px] text-text-secondary leading-relaxed">
          Notre IA analysera votre contrat et le comparera point par point avec
          Livia {offerShortName}. L&apos;analyse est gratuite, instantanée et
          sans engagement.
        </p>
      </div>

      {/* Documents acceptés */}
      <div className="bg-surface-card rounded-card border border-border/60 p-4 space-y-3">
        <p className="text-[13px] font-bold text-text-primary">
          Documents acceptés
        </p>
        {[
          {
            title: "Tableau de garanties",
            desc: "Le document qui liste vos remboursements poste par poste",
          },
          {
            title: "Attestation de mutuelle",
            desc: "Le récapitulatif annuel envoyé par votre mutuelle",
          },
          {
            title: "Échéancier de cotisation",
            desc: "Pour comparer le prix mensuel",
          },
        ].map((doc) => (
          <div key={doc.title} className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center shrink-0 mt-0.5">
              <FileText
                size={16}
                className="text-primary"
                strokeWidth={1.5}
              />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-text-primary">
                {doc.title}
              </p>
              <p className="text-[12px] text-text-secondary">{doc.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Fichiers uploadés */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((f, i) => (
            <div
              key={`${f.name}-${i}`}
              className="flex items-center gap-3 bg-surface-card rounded-xl border border-border/60 px-4 py-3"
            >
              <div className="w-8 h-8 rounded-lg bg-success-container flex items-center justify-center shrink-0">
                <Check
                  size={14}
                  className="text-success-on-container"
                  strokeWidth={2.5}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-text-primary truncate">
                  {f.name}
                </p>
                <p className="text-[11px] text-text-secondary">
                  {(f.size / 1024).toFixed(0)} Ko
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRemoveFile(i)}
                className="w-7 h-7 rounded-full hover:bg-surface-secondary flex items-center justify-center shrink-0 transition-colors"
              >
                <X size={14} className="text-text-tertiary" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Zone d'upload — toujours visible pour ajouter d'autres docs */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="relative border-2 border-dashed rounded-2xl p-6 flex flex-col items-center gap-3 transition-colors border-border hover:border-primary/30 bg-surface-card"
      >
        <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center">
          <Upload size={20} className="text-primary" />
        </div>
        <p className="text-[13px] font-semibold text-text-primary text-center">
          {files.length === 0
            ? "Glissez vos documents ici"
            : "Ajouter un autre document"}
        </p>
        <p className="text-[11px] text-text-secondary">
          PDF ou photo — 10 Mo max par fichier
        </p>

        <div className="flex gap-3 mt-1">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-text-inverse text-[13px] font-bold rounded-full hover:bg-primary-hover transition-colors"
          >
            <Upload size={14} />
            Parcourir
          </button>
          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2.5 border-2 border-border text-text-primary text-[13px] font-bold rounded-full hover:border-primary/40 transition-colors"
          >
            <Camera size={14} />
            Photo
          </button>
        </div>

        {/* Hidden inputs */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) onAddFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) onAddFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {/* CTA */}
      {files.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-[12px] text-text-secondary text-center mb-3">
            {files.length} document{files.length > 1 ? "s" : ""} prêt
            {files.length > 1 ? "s" : ""} pour l&apos;analyse
          </p>
          <button
            type="button"
            onClick={onStartAnalysis}
            className="group w-full py-4 bg-primary hover:bg-primary-hover text-text-inverse text-[15px] font-bold rounded-full flex items-center justify-center gap-2.5 transition-all duration-300 shadow-md hover:shadow-glow btn-expressive"
          >
            <Sparkles size={18} />
            Analyser {files.length > 1 ? "mes documents" : "mon contrat"}
            <ArrowRight
              size={16}
              strokeWidth={2.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
