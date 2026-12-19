import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/psxdvqblc.css';
import '../../css/i/itgh3tbui.css';
import '../../css/v/v40plcb0o.css';
import '../../css/c/c_3iu9b3s.css';
import '../../css/h/hxxtk056v.css';
import '../../css/z/zkkmjm0ev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="psxdvqblc"/><path class="itgh3tbui"/><path class="v40plcb0o"/><path class="c_3iu9b3s"/><path class="hxxtk056v"/><path class="zkkmjm0ev"/></g>`,
		"fallback": "fmicon:clipboard-export-broken",
	});
}

export default Component;
