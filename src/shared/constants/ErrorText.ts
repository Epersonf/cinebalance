import { DomainErrorCode } from '../../modules/pool/domain/DomainErrorCode';

export class ErrorText {
  static readonly byCode: Record<DomainErrorCode, string> = {
    [DomainErrorCode.BlankTitle]: 'Escreva o nome do filme.',
    [DomainErrorCode.NoFreeSlot]: 'Suas vagas desta rodada já estão cheias.',
    [DomainErrorCode.IncompleteUrn]: 'A urna ainda não está completa.',
    [DomainErrorCode.UnknownParticipant]: 'Participante não encontrado.',
    [DomainErrorCode.BlankPoolName]: 'Dê um nome ao grupo.',
    [DomainErrorCode.BlankMemberName]: 'Todo mundo precisa de um nome.',
    [DomainErrorCode.DuplicateName]: 'Há dois participantes com o mesmo nome.',
    [DomainErrorCode.ParticipantCount]: 'O grupo precisa ter de 2 a 8 pessoas.',
    [DomainErrorCode.InvalidQuota]: 'Escolha a quantidade de filmes por pessoa.',
  };
}
