import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sgsg_9jzs.css';
import '../../css/s/sdyi9nbaa.css';
import '../../css/q/qwwuorb1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sgsg_9jzs"/><path class="sdyi9nbaa"/><path class="qwwuorb1t"/></g>`,
		"fallback": "nodo:coconut",
	});
}

export default Component;
