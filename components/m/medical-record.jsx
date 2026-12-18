import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tqpszjnlt.css';
import '../../css/l/l8ndombhn.css';
import '../../css/y/yza3u6b3g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tqpszjnlt"/><rect class="l8ndombhn"/><path class="yza3u6b3g"/></g>`,
		"fallback": "nodo:medical-record",
	});
}

export default Component;
