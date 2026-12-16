import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/flrorqbqm.css';
import '../../css/c/cyfmy1xxl.css';
import '../../css/v/vpzdpfbsw.css';
import '../../css/t/tbf52w0si.css';
import '../../css/e/emka1ac3y.css';
import '../../css/m/m1hl3cp4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="flrorqbqm wm-k"/><path class="cyfmy1xxl wm-deco"/><path class="vpzdpfbsw wm-k"/><path class="tbf52w0si wm-shadow"/><path class="emka1ac3y wm-shine"/><path class="m1hl3cp4y wm-shine"/></g>`,
		"fallback": "withicons-valentine:fire-extinguisher",
	});
}

export default Component;
