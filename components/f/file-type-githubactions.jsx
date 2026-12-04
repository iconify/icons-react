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
		"content": `<style>.k4eojmbvy {
  d: path("M2.58 7.83a5.25 5.25 0 1 0 10.5 0a5.25 5.25 0 1 0-10.5 0m9.34 8.75a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0m0 9.34a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0m10.5-9.34a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0m-5.82-.8l-1.79 1.78l-.87-.87m10.5 0l.87.87l1.8-1.79M6.07 5.97c0-.46.5-.73.9-.49l2.98 1.88a.58.58 0 0 1 0 .99L6.97 10.2a.58.58 0 0 1-.89-.5zm1.17 7.11v8.75a4.1 4.1 0 0 0 4.08 4.09h.59M7.25 13.1a3.5 3.5 0 0 0 3.48 3.48h1.16m7.06 0h3.47");
}

.lllwoh_mb {
  fill: none;
  stroke: var(--svg-color--2088ff, #2088ff);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-17px, 1.17px);
}

.n96agqbpf {
  stroke: var(--svg-color--79b8ff, #79b8ff);
  d: path("M22.42 25.92a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0m-.58 0l-.6.02");
}
</style><g class="lllwoh_mb"><path class="k4eojmbvy"/><path class="n96agqbpf"/></g>`,
		"fallback": "vscode-icons:file-type-githubactions",
	});
}

export default Component;
