import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/halwfrlgt.css';
import '../../css/q/qjyt68z6r.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="halwfrlgt"/><path class="qjyt68z6r"/><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:link-square",
	});
}

export default Component;
