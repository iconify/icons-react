import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/lttwebcdz.css';
import '../../css/v/vuxpx_biz.css';
import '../../css/t/tlq009b_r.css';
import '../../css/a/ae2l_4bpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="lttwebcdz"/><path class="vuxpx_biz"/><path class="tlq009b_r"/><path class="ae2l_4bpt"/></g>`,
		"fallback": "fmicon:watch-twotone",
	});
}

export default Component;
