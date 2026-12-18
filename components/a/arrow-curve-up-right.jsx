import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sg1qhbbur.css';
import '../../css/g/gp3gil0ft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sg1qhbbur"/><path class="gp3gil0ft"/></g>`,
		"fallback": "nodo:arrow-curve-up-right",
	});
}

export default Component;
