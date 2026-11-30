import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wwmuemiwn.css';
import '../../css/v/vd3e_vbvb.css';
import '../../css/n/ndx0d_b9l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wwmuemiwn"/><path class="vd3e_vbvb"/><path class="ndx0d_b9l"/></g>`,
		"fallback": "iconaut:laptop-off",
	});
}

export default Component;
