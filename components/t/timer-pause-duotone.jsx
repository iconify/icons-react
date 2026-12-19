import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hlu85ipeu.css';
import '../../css/q/qyntkabje.css';
import '../../css/f/fu9ww9bwc.css';
import '../../css/c/cbaggik2b.css';
import '../../css/j/j8sn1oe6w.css';
import '../../css/c/c9q7ivbrf.css';
import '../../css/j/jpg7s1afp.css';
import '../../css/t/td5bfdbxh.css';
import '../../css/e/e-tvaw9sh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hlu85ipeu"/><path class="qyntkabje"/><path class="fu9ww9bwc"/><path class="cbaggik2b"/></g><path class="j8sn1oe6w"/><path class="c9q7ivbrf"/><path class="jpg7s1afp"/><path class="td5bfdbxh"/><path class="e-tvaw9sh"/></g>`,
		"fallback": "fmicon:timer-pause-duotone",
	});
}

export default Component;
