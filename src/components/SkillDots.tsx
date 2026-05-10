type SkillDotsProps = {
  level: number;
};

export function SkillDots({ level }: SkillDotsProps) {
  return (
    <span className="skill-dots" aria-label={`${level} out of 5`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <i key={index} className={index < level ? 'is-filled' : ''} />
      ))}
    </span>
  );
}
