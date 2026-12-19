import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dkxfsqvyg.css';
import '../../css/n/n2epz3bwr.css';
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
		"content": `<g class="hntgybcog"><path class="dkxfsqvyg"/><path class="n2epz3bwr"/><path class="yjzwi7bvr"/><path class="bl7xke_5q"/><path class="o8452zrcb"/></g>`,
		"fallback": "fmicon:mask",
	});
}

export default Component;
