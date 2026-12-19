import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/d1-63ob8i.css';
import '../../css/r/r1zc4k1lf.css';
import '../../css/v/v40plcb0o.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/h/hxxtk056v.css';
import '../../css/z/z_ljo1q9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="d1-63ob8i"/><path class="r1zc4k1lf"/><path class="v40plcb0o"/><g class="n52mgrb1s"><path class="hxxtk056v"/><path class="z_ljo1q9e"/></g></g>`,
		"fallback": "fmicon:clipboard-export-twotone",
	});
}

export default Component;
