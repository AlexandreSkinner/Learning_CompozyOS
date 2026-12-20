# Percebeu sozinho que o corpo do revisor parecia uma skill

Perguntou qual a diferença entre agente e skill, porque o revisor "parece mais apropriado como skill". A intuição está meio certa: o corpo do revisor é quase todo procedimento (checklist), mas a garantia de só ler (`approve-reads`), o modelo e o fato de ser alvo de automação exigem um agente. A Lição 3 divide os dois: a skill `revisao-indices` fica em `.compozy/skills/`, e o agente fica enxuto, apontando para a skill.

**Evidence:** pergunta espontânea durante a preparação das lições 3 e 4.
**Implications:** ele está pensando em arquitetura de agentes, não só seguindo passos. Daqui em diante, sempre separar "quem age (permissões)" de "como se faz (skill)". Na Lição 4, a automação aponta para o agente e o prompt cita a skill.
