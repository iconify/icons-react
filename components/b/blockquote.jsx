import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bhmgxdbrq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="4" y1="4" y2="20"/><path class="bhmgxdbrq"/><line x1="8.5" x2="20" y1="14" y2="14"/><line x1="8.5" x2="16" y1="19" y2="19"/></g>`,
		"fallback": "nodo:blockquote",
	});
}

export default Component;
