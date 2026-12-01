import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bvf3zs-ea {
  fill: var(--svg-color--fff, #fff);
  d: path("M22.02 20.83a.8.8 0 0 0-.79-.79a.79.79 0 0 0 0 1.58c.44 0 .79-.35.79-.79m-2.88-2.63a.79.79 0 0 0 0-1.58a.79.79 0 0 0 0 1.58m-2.36 2.9a.79.79 0 0 0 0-1.58a.79.79 0 0 0 0 1.58m5.77-.27c0 .64-.46 1.17-1.05 1.29v1.61a.3.3 0 0 1-.27.26H19.4v1.58h-.52v-2.9h-2.1a.26.26 0 0 1-.26-.26v-.81a1.32 1.32 0 0 1 .26-2.61a1.32 1.32 0 0 1 .26 2.61v.55h1.84V18.7a1.31 1.31 0 0 1 .26-2.6a1.31 1.31 0 0 1 .26 2.6v4.77h1.57v-1.35a1.32 1.32 0 0 1 .27-2.6c.72 0 1.31.59 1.31 1.31m3.81-1.29c0 1.92-1.44 2.61-2.78 2.61v-.53c.68 0 2.25-.2 2.25-2.08c0-1.41-1.07-1.93-1.96-2.11a.3.3 0 0 1-.21-.24c-.07-1.1-.71-1.5-1.24-1.5q-.56.02-.92.47a.26.26 0 0 1-.46-.06q-.3-.84-.87-1.4a3.2 3.2 0 0 0-3.54-.68a3.2 3.2 0 0 0-1.85 2.79q0 .19.03.37a.3.3 0 0 1-.2.29c-.61.15-1.64.62-1.64 2.04v.16c.06 1.09 1.03 1.95 2.2 1.95h.3v.53h-.3a2.67 2.67 0 0 1-2.72-2.45l-.01-.19a2.5 2.5 0 0 1 1.83-2.49l-.01-.21c0-1.36.93-2.77 2.17-3.28a3.7 3.7 0 0 1 4.1.79q.52.51.85 1.22a1.7 1.7 0 0 1 1.04-.37c.78 0 1.59.55 1.74 1.79c1.42.35 2.2 1.26 2.2 2.58");
}

.d2kvgvbvc {
  fill-rule: evenodd;
}

.txydsggrc {
  fill: var(--svg-color--dda27a, #dda27a);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.w9ir4fbti {
  fill: var(--svg-color--ed7100, #ed7100);
  d: path("M8.9 8.9h21v21h-21z");
}

.wdt4xvx9d {
  fill: var(--svg-color--dda27a, #dda27a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="wdt4xvx9d"/><path class="txydsggrc"/><g class="d2kvgvbvc"><path class="w9ir4fbti"/><path class="bvf3zs-ea"/></g>`,
		"fallback": "vscode-icons:folder-type-elasticbeanstalk-opened",
	});
}

export default Component;
