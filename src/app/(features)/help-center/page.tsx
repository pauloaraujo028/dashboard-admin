import { IconPlanet } from "@tabler/icons-react";

const HelpCenterPage = () => {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <div className="m-auto flex h-full w-full flex-col items-center justify-center gap-2">
        <IconPlanet size={100} />
        <h1 className="text-4xl font-bold leading-tight">Em breve 👀</h1>
        <p className="text-center text-muted-foreground">
          Esta página ainda não foi criada. <br />
          Mas fique ligado!
        </p>
      </div>
    </div>
  );
};

export default HelpCenterPage;
