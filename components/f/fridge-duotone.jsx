import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/szn6mre7s.css';
import '../../css/h/h2omtfdxo.css';
import '../../css/o/ohgd3gv4d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="szn6mre7s"/><path class="szn6mre7s"/><path class="h2omtfdxo"/><path class="ohgd3gv4d"/></g>`,
		"fallback": "kineticons:fridge-duotone",
	});
}

export default Component;
