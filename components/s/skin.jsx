import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qpgdzccfz.css';
import '../../css/m/mh9jqwb2c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qpgdzccfz"/><path class="mh9jqwb2c"/></g>`,
		"fallback": "nodo:skin",
	});
}

export default Component;
