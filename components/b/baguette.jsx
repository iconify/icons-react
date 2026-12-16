import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/ed_0yskfi.css';
import '../../css/r/r1h73lbik.css';
import '../../css/z/zajwm9bzr.css';
import '../../css/k/kpdbicr3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="ed_0yskfi wm-shadow"/><path class="r1h73lbik wm-shadow"/><path class="zajwm9bzr"/><path class="kpdbicr3x"/></g>`,
		"fallback": "withicons-brutal:baguette",
	});
}

export default Component;
