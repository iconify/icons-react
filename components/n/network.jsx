import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/rvb_al_wx.css';
import '../../css/p/pj1fm36gc.css';
import '../../css/z/z1-ljkuwg.css';
import '../../css/k/kb9-pwbvr.css';
import '../../css/x/x0e921bsc.css';
import '../../css/v/v7z3o4yfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="rvb_al_wx wm-shadow"/><path class="pj1fm36gc wm-shadow"/><path class="z1-ljkuwg"/><path class="kb9-pwbvr"/><path class="x0e921bsc"/><path class="v7z3o4yfq"/></g>`,
		"fallback": "withicons-brutal:network",
	});
}

export default Component;
