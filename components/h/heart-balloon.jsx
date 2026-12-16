import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/eisxcoj2q.css';
import '../../css/f/fsxk9sbyx.css';
import '../../css/l/lbbev1fuv.css';
import '../../css/g/gy5ft-90a.css';
import '../../css/g/gkih0_bvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="eisxcoj2q wm-shadow"/><path class="fsxk9sbyx"/><path class="lbbev1fuv"/><path class="gy5ft-90a wm-shine"/><path class="gkih0_bvd"/></g>`,
		"fallback": "withicons-retro:heart-balloon",
	});
}

export default Component;
