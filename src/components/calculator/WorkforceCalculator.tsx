"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { MagneticLink } from "@/components/animations/MagneticLink";
import "@/styles/calculator.css";

function clampNumber(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function WorkforceCalculator() {
  const [shifts, setShifts] = useState(2);
  const [workersPerShift, setWorkersPerShift] = useState(12);
  const [daysPerWeek, setDaysPerWeek] = useState(6);
  const [bufferPercent, setBufferPercent] = useState(10);

  const workerShiftsPerDay = shifts * workersPerShift;
  const weeklyWorkerShifts = workerShiftsPerDay * daysPerWeek;
  const additionalWorkforce = Number(
    ((workerShiftsPerDay * bufferPercent) / 100).toFixed(1)
  );

  return (
    <section id="calculator" className="calc-section section-py">
      <div className="container-fluid">
        <div style={{ maxWidth: "48rem" }}>
          <h2 className="heading-xl">
            How much manpower does your operation need?
          </h2>
          <p
            className="lead-copy"
            style={{ marginTop: "1.2rem", color: "var(--light-muted)" }}
          >
            Adjust shifts, workers per shift, working days and optional reserve
            percentage to generate an instant operational estimate.
          </p>
        </div>

        <div className="calc-grid">
          <div className="calc-controls">
            <div className="calc-field">
              <div className="calc-label-row">
                <label htmlFor="calc-shifts" className="calc-label">
                  Number of shifts per day
                </label>
                <span className="calc-readout">{shifts}</span>
              </div>
              <input
                id="calc-shifts"
                type="range"
                min={1}
                max={4}
                step={1}
                value={shifts}
                onChange={(e) => setShifts(clampNumber(Number(e.target.value), 1, 4))}
                className="calc-range"
              />
            </div>

            <div className="calc-field">
              <div className="calc-label-row">
                <label htmlFor="calc-workers" className="calc-label">
                  Workers required per shift
                </label>
                <input
                  id="calc-workers"
                  type="number"
                  min={1}
                  max={500}
                  value={workersPerShift}
                  onChange={(e) =>
                    setWorkersPerShift(clampNumber(Number(e.target.value), 1, 500))
                  }
                  className="calc-input-inline"
                />
              </div>
              <input
                aria-label="Workers required per shift slider"
                type="range"
                min={1}
                max={120}
                step={1}
                value={Math.min(workersPerShift, 120)}
                onChange={(e) =>
                  setWorkersPerShift(clampNumber(Number(e.target.value), 1, 500))
                }
                className="calc-range"
              />
            </div>

            <div className="calc-field">
              <div className="calc-label-row">
                <label htmlFor="calc-days" className="calc-label">
                  Working days per week
                </label>
                <span className="calc-readout">{daysPerWeek}</span>
              </div>
              <input
                id="calc-days"
                type="range"
                min={1}
                max={7}
                step={1}
                value={daysPerWeek}
                onChange={(e) =>
                  setDaysPerWeek(clampNumber(Number(e.target.value), 1, 7))
                }
                className="calc-range"
              />
            </div>

            <div className="calc-field">
              <div className="calc-label-row">
                <label htmlFor="calc-buffer" className="calc-label">
                  Optional additional workforce buffer (%)
                </label>
                <span className="calc-readout">{bufferPercent}%</span>
              </div>
              <input
                id="calc-buffer"
                type="range"
                min={0}
                max={40}
                step={1}
                value={bufferPercent}
                onChange={(e) =>
                  setBufferPercent(clampNumber(Number(e.target.value), 0, 40))
                }
                className="calc-range"
              />
            </div>
          </div>

          <div className="calc-results" aria-live="polite">
            <div className="calc-result-row">
              <span className="calc-result-title">Total worker-shifts per day</span>
              <span className="calc-result-value is-accent">
                {workerShiftsPerDay.toLocaleString("en-IN")}
              </span>
              <span className="calc-result-formula">
                {shifts} shifts × {workersPerShift} workers per shift
              </span>
            </div>

            <div className="calc-result-row">
              <span className="calc-result-title">
                Estimated weekly worker-shifts
              </span>
              <span className="calc-result-value">
                {weeklyWorkerShifts.toLocaleString("en-IN")}
              </span>
              <span className="calc-result-formula">
                {workerShiftsPerDay} worker-shifts × {daysPerWeek} working days
              </span>
            </div>

            <div className="calc-result-row">
              <span className="calc-result-title">
                Estimated additional workforce
              </span>
              <span className="calc-result-value">
                {additionalWorkforce.toLocaleString("en-IN")}
              </span>
              <span className="calc-result-formula">
                {workerShiftsPerDay} base workforce × {bufferPercent}% ÷ 100
              </span>
            </div>

            <p className="calc-disclaimer">
              This calculation is a preliminary operational estimate based solely
              on your inputs. It is not an official staffing quotation.
            </p>

            <div>
              <MagneticLink href="/contact" className="btn-brass">
                Discuss Your Requirement
                <ArrowRight size={16} aria-hidden="true" />
              </MagneticLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
