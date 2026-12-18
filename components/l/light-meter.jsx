import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/otzbzwb-m.css';
import '../../css/l/l1q4dwbzi.css';
import '../../css/m/m-c0geb2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="otzbzwb-m"/><path class="l1q4dwbzi"/><rect class="m-c0geb2m"/></g>`,
		"fallback": "nodo:light-meter",
	});
}

export default Component;
