import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vwvt_0bfz.css';
import '../../css/b/bx2qcvb_v.css';
import '../../css/s/swp11hbpb.css';
import '../../css/p/pxgrn4llj.css';
import '../../css/u/ulbd6sf2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vwvt_0bfz"/><path class="bx2qcvb_v wm-a"/><path class="swp11hbpb wm-a"/><path class="pxgrn4llj"/><path class="ulbd6sf2j wm-a"/></g>`,
		"fallback": "withicons:tablet-smartphone-duo",
	});
}

export default Component;
