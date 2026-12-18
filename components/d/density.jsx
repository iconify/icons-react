import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/igx_h7btn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="12.5" y1="5" y2="5"/><line x1="3" x2="12.5" y1="9.67" y2="9.67"/><line x1="3" x2="12.5" y1="14.33" y2="14.33"/><line x1="3" x2="12.5" y1="19" y2="19"/><line x1="18.5" x2="18.5" y1="5" y2="19"/><path class="igx_h7btn"/></g>`,
		"fallback": "nodo:density",
	});
}

export default Component;
