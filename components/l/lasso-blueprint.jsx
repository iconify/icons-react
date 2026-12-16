import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/d/du7yqobhc.css';
import '../../css/q/qkubsrbgq.css';
import '../../css/j/jus5sgc3w.css';
import '../../css/b/bmgn6db5t.css';
import '../../css/y/yd-cpybts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="du7yqobhc wm-deco"/><path class="qkubsrbgq wm-k"/><path class="jus5sgc3w wm-k"/><path class="bmgn6db5t wm-k"/><path class="wm-a yd-cpybts"/></g>`,
		"fallback": "withicons:lasso-blueprint",
	});
}

export default Component;
