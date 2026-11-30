import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cg23_2b5x.css';
import '../../css/w/weqndxbwb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cg23_2b5x"/><path class="weqndxbwb"/><path class="cg23_2b5x"/><path class="weqndxbwb"/></g>`,
		"fallback": "kineticons:weight-duotone",
	});
}

export default Component;
