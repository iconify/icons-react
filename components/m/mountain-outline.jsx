import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a2we3ztkf.css';
import '../../css/y/y9manv-tk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a2we3ztkf"/><path class="y9manv-tk"/></g>`,
		"fallback": "fmicon:mountain-outline",
	});
}

export default Component;
