import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgs63sbkq.css';
import '../../css/y/ytopibb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jgs63sbkq"/><circle class="ytopibb5c"/><line x1="8.75" x2="10.25" y1="5" y2="9.25"/><line x1="15.25" x2="13.75" y1="5" y2="9.25"/></g>`,
		"fallback": "nodo:oyster",
	});
}

export default Component;
