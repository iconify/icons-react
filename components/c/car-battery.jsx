import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x0d5g-4py.css';
import '../../css/z/z93lb3bsv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="x0d5g-4py"/><path class="z93lb3bsv"/><line x1="14.5" x2="18.5" y1="13.75" y2="13.75"/></g>`,
		"fallback": "nodo:car-battery",
	});
}

export default Component;
