import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vyy1k5eyw.css';
import '../../css/q/q3vuh3bpq.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vyy1k5eyw"/><line x1="15" x2="9" y1="9" y2="15"/><circle class="q3vuh3bpq"/><path class="hgmq58j-w"/></g>`,
		"fallback": "nodo:discount-check",
	});
}

export default Component;
