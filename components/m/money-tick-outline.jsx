import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jp2yslb9y.css';
import '../../css/j/j95mdjblc.css';
import '../../css/t/t2q687vkd.css';
import '../../css/c/clckygbqu.css';
import '../../css/t/tubkl9uxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jp2yslb9y"/><path class="j95mdjblc"/><path class="t2q687vkd"/><path class="clckygbqu"/><path class="tubkl9uxn"/></g>`,
		"fallback": "fmicon:money-tick-outline",
	});
}

export default Component;
