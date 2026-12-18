import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nlzyrnbwh.css';
import '../../css/v/v2o475v8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nlzyrnbwh"/><path class="v2o475v8v"/></g>`,
		"fallback": "nodo:hoodie",
	});
}

export default Component;
