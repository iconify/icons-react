import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qe9i6sbsw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="2.75" y2="4.75"/><path class="qe9i6sbsw"/><line x1="4" x2="20" y1="21" y2="21"/></g>`,
		"fallback": "nodo:airport",
	});
}

export default Component;
