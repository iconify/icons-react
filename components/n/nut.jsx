import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mnea5q6gn.css';
import '../../css/m/m10ymsugb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mnea5q6gn"/><circle class="m10ymsugb"/></g>`,
		"fallback": "nodo:nut",
	});
}

export default Component;
