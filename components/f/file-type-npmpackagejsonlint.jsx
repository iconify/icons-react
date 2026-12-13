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
		"content": `<style>.dxpri0b2c {
  stroke: var(--svg-color--e3eaf2, #e3eaf2);
  stroke-width: var(--svg-stroke-width--2-15px, 2.15px);
  d: path("M16 3.08L27.49 9.3v12.92L16 28.92l-11.49-6.7V9.3z");
}

.s53vmbcgz {
  fill: none;
  stroke-linejoin: round;
}

.ya_abzbiw {
  stroke: var(--svg-color--f2855e, #f2855e);
  stroke-width: var(--svg-stroke-width--2-87px, 2.87px);
  d: path("m10.26 6.19l11.48 6.22v6.46");
}

.zdx7__byt {
  stroke: var(--svg-color--e3eaf2, #e3eaf2);
  stroke-width: var(--svg-stroke-width--2-15px, 2.15px);
  d: path("M4.51 9.3L16 15.52L27.49 9.3M16 15.52v13.4");
}
</style><g class="s53vmbcgz"><path class="dxpri0b2c"/><path class="zdx7__byt"/><path class="ya_abzbiw"/></g>`,
		"fallback": "vscode-icons:file-type-npmpackagejsonlint",
	});
}

export default Component;
