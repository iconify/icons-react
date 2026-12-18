import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifmfo8sqo.css';
import '../../css/y/ytf31r3sq.css';
import '../../css/n/nh8-7n4id.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ifmfo8sqo"/><path class="ytf31r3sq"/><circle class="nh8-7n4id"/></g>`,
		"fallback": "nodo:chat-image",
	});
}

export default Component;
