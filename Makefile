VERSION = v0.1.5

.PHONY: build
build:
	docker build -t akesosp/project-informer:$(VERSION) .

