import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywo_gf07i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="14" y1="6.5" y2="6.5"/><line x1="3.5" x2="20.5" y1="11" y2="11"/><path class="ywo_gf07i"/><line x1="3.5" x2="9" y1="15.5" y2="15.5"/><line x1="3.5" x2="16" y1="19.5" y2="19.5"/></g>`,
		"fallback": "nodo:footnote",
	});
}

export default Component;
