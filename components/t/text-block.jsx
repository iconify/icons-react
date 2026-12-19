import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/c/cq3bkxb-u.css';
import '../../css/t/t--s3bbzz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="cq3bkxb-u"/><path class="t--s3bbzz"/></g>`,
		"fallback": "fmicon:text-block",
	});
}

export default Component;
