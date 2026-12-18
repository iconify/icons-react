import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s808drbki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="3" y1="7" y2="15"/><line x1="21" x2="21" y1="7" y2="15"/><path class="s808drbki"/></g>`,
		"fallback": "nodo:handshake",
	});
}

export default Component;
