import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b9e54f3pf.css';
import '../../css/y/ybn7njb8u.css';
import '../../css/t/t9kw64bek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b9e54f3pf"/><path class="ybn7njb8u"/><path class="t9kw64bek"/></g>`,
		"fallback": "fmicon:lock-circle-bold",
	});
}

export default Component;
