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
		"content": `<style>.c6olpacdq {
  fill: var(--svg-color--ffcf39, #ffcf39);
  d: path("m16.42 8.5l9.22 9.22h-9.22z");
  opacity: var(--svg-opacity--0-9, 0.9);
}

.e_x_9mbni {
  fill: var(--svg-color--f9a040, #f9a040);
  d: path("m25.75 24.4l-9.32-9.33h9.32z");
  opacity: var(--svg-opacity--0-7, 0.7);
}

.fleoh5b7x {
  fill: var(--svg-color--ffcf39, #ffcf39);
  d: path("M11.92 11.33L2.59 2H13.8v9.33zm8.2 9.34L29.45 30h-9.33z");
  opacity: var(--svg-opacity--0-9, 0.9);
}

.j7s0sk62a {
  fill: var(--svg-color--f9a040, #f9a040);
  d: path("M16.3 20.67L25.64 30H16.3z");
  opacity: var(--svg-opacity--0-8, 0.8);
}

.ly5vany6o {
  fill: var(--svg-color--ffca20, #ffca20);
  d: path("m27.49 14.1l-9.34-9.34h9.34z");
  opacity: var(--svg-opacity--0-7, 0.7);
}

.m87ndi4df {
  fill: var(--svg-color--fcbc7c, #fcbc7c);
  d: path("M13.8 9.43L6.38 2h7.44z");
  opacity: var(--svg-opacity--0-9, 0.9);
}

.mv6uk6sit {
  fill: var(--svg-color--ffca20, #ffca20);
  d: path("M11.62 2h5.29l4.04 4.04h-9.33z");
  opacity: var(--svg-opacity--0-7, 0.7);
}

.u4y4xab6z {
  fill: var(--svg-color--ffc737, #ffc737);
  d: path("M13.8 29.96L2.56 18.7H13.8z");
  opacity: var(--svg-opacity--0-7, 0.7);
}

.yt5gagblu {
  fill: var(--svg-color--ffe490, #ffe490);
  d: path("m13.8 20.67l-9.32-9.34h9.33zm10.06-4.73L16.42 8.5h7.44zm.87 13.2l-8.46-8.47h8.46z");
  opacity: var(--svg-opacity--0-7, 0.7);
}
</style><path class="ly5vany6o"/><path class="mv6uk6sit"/><path class="fleoh5b7x"/><path class="yt5gagblu"/><path class="m87ndi4df"/><path class="j7s0sk62a"/><path class="e_x_9mbni"/><path class="c6olpacdq"/><path class="u4y4xab6z"/>`,
		"fallback": "vscode-icons:file-type-flow",
	});
}

export default Component;
