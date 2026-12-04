import { Space, SpaceMember } from "@/features/spaces/types/spacesType";

export function spaceFixture(overrides: Partial<Space> = {}): Space {
	return {
		id: "idteste123",
		name: "Nome do Espaço de Teste",
		created_at: "2026-12-04T12:00:00.000Z",
		...overrides
	};
}

export function spaceMembersFixture(overrides: Partial<SpaceMember> = {}): SpaceMember {
	return {
		space_id: spaceFixture().id,
		user_id: "idUserTeste1234",
		joined_at: "2026-12-04T12:00:00.000Z",
		...overrides
	};
}

export function spacesListFixture(): Space[] {
	return [
		spaceFixture(),
		spaceFixture({
			id: "idteste456",
			name: "Outro Espaço de Teste"
		})
	];
}

export function spaceMembersListFixture(): SpaceMember[] {
	return [
		spaceMembersFixture(),
		spaceMembersFixture({
			user_id: "idUserTeste5678"
		})
	];
}