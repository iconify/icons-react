import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/ved0b3poj.css';
import '../../css/i/iw9nl9xcm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ved0b3poj"/><line x1="12.5" x2="20.5" y1="6.5" y2="6.5"/><path class="iw9nl9xcm"/></g>`,
		"fallback": "nodo:play-queue-plus",
	});
}

export default Component;
