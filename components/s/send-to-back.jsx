import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/e/ey6rk3qbm.css';
import '../../css/z/zg5d0ub1s.css';
import '../../css/c/clk5k7cfm.css';
import '../../css/j/jraeqt6pe.css';
import '../../css/h/hcv1lmlbj.css';
import '../../css/f/f2csqcb1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ey6rk3qbm"/><path class="wm-shine zg5d0ub1s"/><path class="clk5k7cfm wm-k"/><path class="jraeqt6pe wm-a"/><path class="hcv1lmlbj"/><path class="f2csqcb1q"/></g>`,
		"fallback": "withicons-kawaii:send-to-back",
	});
}

export default Component;
