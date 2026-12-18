import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/far3tts6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="far3tts6b"/><line x1="12" x2="12" y1="4.5" y2="19.5"/><line x1="16" x2="16" y1="4.5" y2="19.5"/><line x1="12" x2="18" y1="4.5" y2="4.5"/></g>`,
		"fallback": "nodo:pilcrow",
	});
}

export default Component;
