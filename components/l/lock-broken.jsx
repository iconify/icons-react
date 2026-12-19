import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fg4t7bcir.css';
import '../../css/q/qdb82y5fn.css';
import '../../css/c/cr377tu4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fg4t7bcir"/><path class="qdb82y5fn"/><path class="cr377tu4x"/></g>`,
		"fallback": "fmicon:lock-broken",
	});
}

export default Component;
