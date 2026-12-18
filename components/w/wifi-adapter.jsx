import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tbfjdpb6y.css';
import '../../css/p/p5oi7dbqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="tbfjdpb6y"/><path class="p5oi7dbqy"/></g>`,
		"fallback": "nodo:wifi-adapter",
	});
}

export default Component;
