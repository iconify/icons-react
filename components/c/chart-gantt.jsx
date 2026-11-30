import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e1ir8zbep.css';
import '../../css/c/c523ogurv.css';
import '../../css/v/vajax-0mf.css';
import '../../css/z/zzkl9_5_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e1ir8zbep"/><path class="c523ogurv"/><path class="vajax-0mf"/><path class="zzkl9_5_s"/></g>`,
		"fallback": "kineticons:chart-gantt",
	});
}

export default Component;
