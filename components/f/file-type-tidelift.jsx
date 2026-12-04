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
		"content": `<style>.d886rqb4f {
  fill: var(--svg-color--f6914d, #f6914d);
  d: path("M21.55 19.04v6.6c0 1.86 0 1.86-1.86 1.86h-.43c-1.86 0-1.86 0-1.86-1.86v-9.85Z");
}

.f5hd58b_s {
  fill: var(--svg-color--4b5168, #4b5168);
  d: path("M14.26 4.5H4.01C2 4.5 2 4.5 2 6.44s0 1.94 2.01 1.94h6.09v6.84l4.16-3.24Z");
}

.kmh58ljof {
  fill: var(--svg-color--4b5168, #4b5168);
  d: path("M17.4 4.5h9.13C30 4.5 30 4.5 30 6.44c0 1.95 0 1.95-3.47 1.95h-4.98v6.9l-4.15-3.26Z");
}

.s5flpwdth {
  fill: var(--svg-color--f6914d, #f6914d);
  d: path("M10.1 18.99v6.65c0 1.86 0 1.86 1.87 1.86h.43c1.86 0 1.86 0 1.86-1.86v-9.9Z");
}
</style><path class="f5hd58b_s"/><path class="s5flpwdth"/><path class="kmh58ljof"/><path class="d886rqb4f"/>`,
		"fallback": "vscode-icons:file-type-tidelift",
	});
}

export default Component;
