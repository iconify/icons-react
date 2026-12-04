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
		"content": `<style>.go9_k184r {
  fill: var(--svg-color--d7f8ff, #d7f8ff);
  stroke: var(--svg-color--94e5ff, #94e5ff);
  d: path("M12.24 20.83q-.6-.1-.8-.5q-.3-.3-.2-.9l1.33-7.61q.1-.57.47-.84q.36-.25.95-.15l2.86.5q1.65.3 2.75 1.1a4.3 4.3 0 0 1 1.54 2.04q.45 1.24.18 2.78a5.5 5.5 0 0 1-1.11 2.59a4.2 4.2 0 0 1-2.13 1.4q-1.3.38-2.97.09zm3.05-1.63q1.46.25 2.3-.33q.87-.6 1.13-2.07q.26-1.48-.36-2.31q-.6-.84-2.06-1.1l-1.27-.22l-1.02 5.8z");
}

.l9e_pobjc {
  fill: var(--svg-color--ffe5d7, #ffe5d7);
  stroke: var(--svg-color--ffb3b3, #ffb3b3);
  d: path("M11.84 18.68q.4.3.44.8s-.07.6-.29.86q-.33.39-.82.43q-.53.04-1-.38l-4.44-3.86l.28 3.39q.04.6-.29.99q-.33.37-.94.42q-.6.06-1-.26a1.3 1.3 0 0 1-.42-.94l-.62-7.67q-.05-.6.27-.97q.32-.38.93-.43q.6-.05 1 .28q.38.3.44.9l.26 3.16l3.7-4.4q.34-.4.8-.45c.48-.05.61.07.87.29q.39.31.43.79q.04.47-.35.9l-2.7 3.13z");
}

.w9y57z2yk {
  stroke-linejoin: bevel;
  stroke-width: var(--svg-stroke-width--1-46px, 1.46px);
}

.x91-p7-ud {
  fill: var(--svg-color--edd7ff, #edd7ff);
  stroke: var(--svg-color--b094ff, #b094ff);
  d: path("M23.4 21.3q-.64.04-.97-.25q-.34-.3-.37-.9l-.48-7.68q-.04-.6.28-.95q.34-.39.95-.42q.6-.04 1 .3q.38.31.41.9l.42 6.78l3.3-.2q1.25-.1 1.33 1q.03.53-.27.82q-.29.28-.92.31z");
}
</style><g paint-order="stroke" class="w9y57z2yk"><path class="x91-p7-ud"/><path class="go9_k184r"/><path class="l9e_pobjc"/></g>`,
		"fallback": "vscode-icons:file-type-kdl",
	});
}

export default Component;
