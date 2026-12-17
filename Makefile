.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1385 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1385 demo

grafico:
	./bin/ara1385 grafico > assets/grafico.svg

serve:
	./bin/ara1385 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1385 grafico > .grafico-check.svg
	diff assets/grafico.svg .grafico-check.svg
	rm -f .grafico-check.svg
	./bin/ara1385 demo > /dev/null
	./bin/ara1385 curate exemplo/acervo.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__ .grafico-check.svg
