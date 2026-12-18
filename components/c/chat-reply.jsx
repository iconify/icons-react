import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifmfo8sqo.css';
import '../../css/o/o9-cftrvb.css';
import '../../css/c/c9l3sp1lm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ifmfo8sqo"/><path class="o9-cftrvb"/><path class="c9l3sp1lm"/></g>`,
		"fallback": "nodo:chat-reply",
	});
}

export default Component;
