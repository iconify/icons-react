import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r3mj8-f3y.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t0jx3jbag.css';
import '../../css/l/lpty3mbxs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r3mj8-f3y secondary"/><g class="dt0cm9dhy primary"><path class="t0jx3jbag"/><path class="lpty3mbxs"/></g>`,
		"fallback": "iconaut:nginx-duo",
	});
}

export default Component;
