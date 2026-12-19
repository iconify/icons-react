import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ag448szuj.css';
import '../../css/y/yzbsfw6-n.css';
import '../../css/r/rik_3dbyz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ag448szuj"/><path class="yzbsfw6-n"/><path class="rik_3dbyz"/></g>`,
		"fallback": "fmicon:key-outline",
	});
}

export default Component;
