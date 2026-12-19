import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ae1rpixpb.css';
import '../../css/e/ec4ofwxnl.css';
import '../../css/s/sskn_1a4k.css';
import '../../css/j/j7mx2abhp.css';
import '../../css/q/q_oop7b_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ae1rpixpb"/><path class="ec4ofwxnl"/><path class="sskn_1a4k"/><path class="j7mx2abhp"/><path class="q_oop7b_n"/></g>`,
		"fallback": "fmicon:keyboard-twotone",
	});
}

export default Component;
