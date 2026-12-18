import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c2pqo7bzq.css';
import '../../css/p/pkti_ybah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="c2pqo7bzq"/><path class="pkti_ybah"/></g>`,
		"fallback": "nodo:spatial-audio",
	});
}

export default Component;
