import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="12" x2="12" y1="7.5" y2="16.5"/><line x1="16" x2="16" y1="10" y2="14"/></g>`,
		"fallback": "nodo:voice-assistant",
	});
}

export default Component;
