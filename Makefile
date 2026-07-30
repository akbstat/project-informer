VERSION = v0.1.4

.PHONY: build
build:
	docker build -t akesosp/project-informer:$(VERSION) .

