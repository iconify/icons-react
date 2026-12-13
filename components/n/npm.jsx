import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fj903zb0t.css';
import '../../css/h/h600hkuik.css';
import '../../css/g/g8elvbdgp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fj903zb0t"/><path class="h600hkuik"/><path class="g8elvbdgp"/></g>`,
		"fallback": "iconaut:npm",
	});
}

export default Component;
