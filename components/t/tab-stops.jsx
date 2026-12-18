import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkg9-9b3b.css';
import '../../css/f/f60a_bynp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qkg9-9b3b"/><line x1="7" x2="7" y1="4" y2="6.5"/><line x1="12" x2="12" y1="4" y2="7.5"/><line x1="17" x2="17" y1="4" y2="6.5"/><line x1="4" x2="14" y1="16.5" y2="16.5"/><path class="f60a_bynp"/><line x1="17" x2="17" y1="13" y2="20"/></g>`,
		"fallback": "nodo:tab-stops",
	});
}

export default Component;
