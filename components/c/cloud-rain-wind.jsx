import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/ddd1lvb-z.css';
import '../../css/f/fynturbzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ddd1lvb-z"/><line x1="13.5" x2="11" y1="15.75" y2="19.5"/><line x1="18" x2="15.5" y1="15.75" y2="19.5"/><path class="fynturbzd"/><line x1="3" x2="8.5" y1="21" y2="21"/></g>`,
		"fallback": "nodo:cloud-rain-wind",
	});
}

export default Component;
