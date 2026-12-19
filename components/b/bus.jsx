import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a_4--m-4l.css';
import '../../css/p/p5cve2bgh.css';
import '../../css/m/m-ghnpsnw.css';
import '../../css/x/x3bnw-b7g.css';
import '../../css/k/k2_lkubhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a_4--m-4l"/><path class="p5cve2bgh"/><path class="m-ghnpsnw"/><path class="x3bnw-b7g"/><path class="k2_lkubhc"/></g>`,
		"fallback": "fmicon:bus",
	});
}

export default Component;
