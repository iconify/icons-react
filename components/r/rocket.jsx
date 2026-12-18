import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n1-z3xl5w.css';
import '../../css/g/gqivrr8lt.css';
import '../../css/w/wwe_d6-ii.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n1-z3xl5w"/><circle class="gqivrr8lt"/><path class="wwe_d6-ii"/></g>`,
		"fallback": "nodo:rocket",
	});
}

export default Component;
