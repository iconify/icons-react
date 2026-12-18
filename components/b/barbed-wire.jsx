import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a2chtbc3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="7.5" y2="7.5"/><line x1="3.5" x2="20.5" y1="16.5" y2="16.5"/><path class="a2chtbc3q"/></g>`,
		"fallback": "nodo:barbed-wire",
	});
}

export default Component;
