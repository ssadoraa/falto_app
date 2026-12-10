ALTER TABLE public.spaces
ADD COLUMN invite_code TEXT NOT NULL;

CREATE OR REPLACE FUNCTION public.generate_invite_code()
RETURNS text
LANGUAGE plpgsql
VOLATILE
AS $$
	DECLARE
		code_letters text;
		code_numbers text;
		code text;

	BEGIN
		LOOP
			SELECT string_agg(
				substr('ABCDEFGHIJKLMNOPQRSTUVWXYZ', floor(random() * 26)::integer + 1, 1),
				''
				)
			FROM generate_series(1, 3)
			INTO code_letters;

			SELECT LPAD(floor(random() * 10000)::text, 4, '0') 
			INTO code_numbers;

			SELECT code_letters || '-' || code_numbers
			INTO code;

			EXIT WHEN NOT EXISTS (
				SELECT 1
				FROM public.spaces
				WHERE invite_code = code
			);
	
		END LOOP;

		RETURN code;
	END
$$;

ALTER TABLE public.spaces
ADD COLUMN invite_code TEXT NOT NULL
DEFAULT public.generate_invite_code();

ALTER TABLE public.spaces
ADD CONSTRAINT spaces_invite_code_unique UNIQUE (invite_code);