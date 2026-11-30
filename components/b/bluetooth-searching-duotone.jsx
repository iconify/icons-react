import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wiupxcctn.css';
import '../../css/c/cvx-kflks.css';
import '../../css/l/lghuxwbdj.css';
import '../../css/w/wz2_wbbgo.css';
import '../../css/b/bg2tygroc.css';
import '../../css/y/y6e3kecwn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wiupxcctn"/><path class="cvx-kflks"/><path class="lghuxwbdj"/><path class="wz2_wbbgo"/><path class="bg2tygroc"/><path class="y6e3kecwn"/></g>`,
		"fallback": "kineticons:bluetooth-searching-duotone",
	});
}

export default Component;
