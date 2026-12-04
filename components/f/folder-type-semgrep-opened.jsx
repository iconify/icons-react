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
		"content": `<style>.arci--cqp {
  fill: var(--svg-color--2f8872, #2f8872);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.hs6o2crba {
  d: path("M26.09 19.66a3.904 3.904 0 1 1-3.04 1.47c.22.26.31.41.54.8h.14c-.12-.3-.3-.59-.54-.97a3.9 3.9 0 0 1 2.9-1.3m0 1.72a2.19 2.19 0 1 0 0 4.38a2.19 2.19 0 0 0 0-4.38");
}

.i8-llfgnm {
  fill: var(--svg-color--13bf95, #13bf95);
}

.so7jviwrh {
  d: path("M13.91 19.66a3.904 3.904 0 1 0 3.04 1.47c-.22.26-.3.41-.54.8h-.14c.12-.3.3-.59.54-.97a3.9 3.9 0 0 0-2.9-1.3m0 1.72a2.19 2.19 0 1 1 0 4.38a2.19 2.19 0 0 1 0-4.38");
}

.v4x6htbes {
  fill: var(--svg-color--2f8872, #2f8872);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.xgwplspyb {
  d: path("M20 19.66a3.907 3.907 0 0 0-3.05 6.35h.01q.06-.07.11-.14c.16-.22.27-.4.39-.67l.02-.07h.14q-.05.18-.12.35a7 7 0 0 1-.38.71l-.01.01A3.9 3.9 0 0 0 20 27.48c1.1 0 2.15-.47 2.89-1.28l-.01-.01a7 7 0 0 1-.38-.71a2 2 0 0 1-.12-.35h.14l.02.07c.12.27.23.45.39.67q.05.07.11.14h.01A3.907 3.907 0 0 0 20 19.66m0 1.72a2.19 2.19 0 1 1 0 4.38a2.19 2.19 0 0 1 0-4.38");
}
</style><path class="arci--cqp"/><path class="v4x6htbes"/><g class="i8-llfgnm"><path class="hs6o2crba"/><path class="xgwplspyb"/><path class="so7jviwrh"/></g>`,
		"fallback": "vscode-icons:folder-type-semgrep-opened",
	});
}

export default Component;
