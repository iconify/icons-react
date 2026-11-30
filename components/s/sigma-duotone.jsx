import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ca86glbbx.css';
import '../../css/o/o07nyi24i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ca86glbbx"/><path class="o07nyi24i"/></g>`,
		"fallback": "kineticons:sigma-duotone",
	});
}

export default Component;
