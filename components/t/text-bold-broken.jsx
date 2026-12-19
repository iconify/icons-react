import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkr4gabod.css';
import '../../css/d/d6kr1hbap.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bkr4gabod"/><path class="d6kr1hbap"/></g>`,
		"fallback": "fmicon:text-bold-broken",
	});
}

export default Component;
