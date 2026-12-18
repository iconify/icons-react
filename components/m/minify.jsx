import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l7skb1bdh.css';
import '../../css/w/w5n82mbgp.css';
import '../../css/f/flbhvobar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l7skb1bdh"/><line x1="3" x2="6.25" y1="12" y2="12"/><path class="w5n82mbgp"/><line x1="21" x2="17.75" y1="12" y2="12"/><path class="flbhvobar"/></g>`,
		"fallback": "nodo:minify",
	});
}

export default Component;
