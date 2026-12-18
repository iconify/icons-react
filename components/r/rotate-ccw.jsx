import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l8np9ublx.css';
import '../../css/q/qe6w17b6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l8np9ublx"/><path class="qe6w17b6g"/></g>`,
		"fallback": "nodo:rotate-ccw",
	});
}

export default Component;
