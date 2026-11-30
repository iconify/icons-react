import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h33w9el3i.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/x/x7s188mjf.css';
import '../../css/h/h5q3esjkj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h33w9el3i"/><path class="sxs-rfblv"/><path class="x7s188mjf"/><path class="h5q3esjkj"/></g>`,
		"fallback": "kineticons:egg-off-duotone",
	});
}

export default Component;
