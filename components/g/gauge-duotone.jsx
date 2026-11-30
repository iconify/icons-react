import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qsm-6nbcn.css';
import '../../css/q/qfv77qbiz.css';
import '../../css/x/xlq4e9ggw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qsm-6nbcn"/><path class="qfv77qbiz"/><path class="xlq4e9ggw"/></g>`,
		"fallback": "kineticons:gauge-duotone",
	});
}

export default Component;
