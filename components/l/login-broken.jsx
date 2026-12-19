import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/g/gv26jduvd.css';
import '../../css/j/jlp-rgb2o.css';
import '../../css/n/n80jo4b-i.css';
import '../../css/h/hfsqtm0vw.css';
import '../../css/s/s6_sxlb0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="gv26jduvd"/><path class="jlp-rgb2o"/><path class="n80jo4b-i"/><path class="hfsqtm0vw"/><path class="s6_sxlb0t"/></g>`,
		"fallback": "fmicon:login-broken",
	});
}

export default Component;
