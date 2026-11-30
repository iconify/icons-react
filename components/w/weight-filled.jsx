import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uqjb9u2gl.css';
import '../../css/c/cg23_2b5x.css';
import '../../css/m/ms4oahbda.css';
import '../../css/w/weqndxbwb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="uqjb9u2gl"/><path class="cg23_2b5x"/><path class="ms4oahbda"/><path class="weqndxbwb"/></g>`,
		"fallback": "kineticons:weight-filled",
	});
}

export default Component;
