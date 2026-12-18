import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yt7q5gdee.css';
import '../../css/o/omnqw_bgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="21" y1="3.5" y2="3.5"/><rect class="yt7q5gdee"/><rect class="omnqw_bgx"/></g>`,
		"fallback": "nodo:object-align-top",
	});
}

export default Component;
