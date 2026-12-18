import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b1ayz1bgy.css';
import '../../css/r/rjgc-lbwq.css';
import '../../css/g/g7sc5jbat.css';
import '../../css/w/w1_yb-lpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="b1ayz1bgy"/><line x1="4" x2="16" y1="7.5" y2="7.5"/><path class="rjgc-lbwq"/><circle class="g7sc5jbat"/><path class="w1_yb-lpb"/></g>`,
		"fallback": "nodo:french-press",
	});
}

export default Component;
