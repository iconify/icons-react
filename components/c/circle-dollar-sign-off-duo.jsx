import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rvu0f4zsi.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oqf8l1t2k.css';
import '../../css/l/lyobr0b6f.css';
import '../../css/r/roniaxb7d.css';
import '../../css/x/xkwmx0bja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rvu0f4zsi secondary"/><g class="dt0cm9dhy primary"><path class="oqf8l1t2k"/><path class="lyobr0b6f"/><path class="roniaxb7d"/><path class="xkwmx0bja"/></g>`,
		"fallback": "iconaut:circle-dollar-sign-off-duo",
	});
}

export default Component;
