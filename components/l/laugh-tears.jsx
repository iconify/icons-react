import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mhvj7ib2w.css';
import '../../css/q/qhmhz1h5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mhvj7ib2w"/><path class="qhmhz1h5i"/></g>`,
		"fallback": "nodo:laugh-tears",
	});
}

export default Component;
