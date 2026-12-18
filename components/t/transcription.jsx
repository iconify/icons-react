import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="4" y1="6.5" y2="9.5"/><line x1="8" x2="8" y1="4.5" y2="11.5"/><line x1="12" x2="12" y1="6" y2="10"/><line x1="16" x2="16" y1="4" y2="12"/><line x1="20" x2="20" y1="6.5" y2="9.5"/><line x1="4" x2="20" y1="16" y2="16"/><line x1="4" x2="14" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:transcription",
	});
}

export default Component;
