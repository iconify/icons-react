import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q1m15dbht.css';
import '../../css/l/l5jh2iyjv.css';
import '../../css/c/c830lv57a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="q1m15dbht"/><path class="l5jh2iyjv"/><line x1="4" x2="4" y1="8.25" y2="21"/><path class="c830lv57a"/></g>`,
		"fallback": "nodo:meal",
	});
}

export default Component;
