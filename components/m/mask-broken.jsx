import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/veflap-we.css';
import '../../css/h/hi4hii2yy.css';
import '../../css/y/yjzwi7bvr.css';
import '../../css/b/bl7xke_5q.css';
import '../../css/o/o8452zrcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="veflap-we"/><path class="hi4hii2yy"/><path class="yjzwi7bvr"/><path class="bl7xke_5q"/><path class="o8452zrcb"/></g>`,
		"fallback": "fmicon:mask-broken",
	});
}

export default Component;
