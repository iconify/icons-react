import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wj3h8lbhi.css';
import '../../css/s/sfi23cbat.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/b/bd2bhub9q.css';
import '../../css/y/yjzwi7bvr.css';
import '../../css/b/bl7xke_5q.css';
import '../../css/b/bmqgqebeg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wj3h8lbhi"/><path class="sfi23cbat"/><g class="n52mgrb1s"><path class="bd2bhub9q"/><path class="yjzwi7bvr"/><path class="bl7xke_5q"/><path class="bmqgqebeg"/></g></g>`,
		"fallback": "fmicon:mask-twotone",
	});
}

export default Component;
