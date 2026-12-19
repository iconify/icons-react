import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/ztmnhdc3a.css';
import '../../css/x/xc8rrtbpp.css';
import '../../css/y/y6flxowyo.css';
import '../../css/v/vecl42n1z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ztmnhdc3a"/><path class="xc8rrtbpp"/><path class="y6flxowyo"/><path class="vecl42n1z"/></g>`,
		"fallback": "fmicon:airpods-bold",
	});
}

export default Component;
