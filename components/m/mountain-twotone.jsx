import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a2we3ztkf.css';
import '../../css/o/oz5z9xa5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a2we3ztkf"/><path class="oz5z9xa5v"/></g>`,
		"fallback": "fmicon:mountain-twotone",
	});
}

export default Component;
