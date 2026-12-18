import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/c3-eqgbqb.css';
import '../../css/r/ro6-wbbpc.css';
import '../../css/t/t1bl74tyu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="c3-eqgbqb"/><path class="ro6-wbbpc"/><path class="t1bl74tyu"/></g>`,
		"fallback": "kubai-line:cat",
	});
}

export default Component;
