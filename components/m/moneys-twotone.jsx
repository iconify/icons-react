import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/ten8y4brz.css';
import '../../css/k/k982jc-5m.css';
import '../../css/h/hnlsggo_y.css';
import '../../css/d/d_r4l10vu.css';
import '../../css/f/fca8gccwd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ten8y4brz"/><path class="k982jc-5m"/><path class="hnlsggo_y"/><path class="d_r4l10vu"/><path class="fca8gccwd"/></g>`,
		"fallback": "fmicon:moneys-twotone",
	});
}

export default Component;
