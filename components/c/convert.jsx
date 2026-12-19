import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y--uqlblo.css';
import '../../css/j/j5hx78btl.css';
import '../../css/u/usuli1fqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y--uqlblo"/><path class="j5hx78btl"/><path class="usuli1fqg"/></g>`,
		"fallback": "fmicon:convert",
	});
}

export default Component;
