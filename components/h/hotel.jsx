import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/g07xedcpp.css';
import '../../css/v/vzduwgdmd.css';
import '../../css/f/fz-eklilx.css';
import '../../css/a/akio1qbfs.css';
import '../../css/c/csk7ci11l.css';
import '../../css/a/aw_25foxk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="g07xedcpp wm-shadow"/><path class="vzduwgdmd wm-k"/><path class="fz-eklilx wm-k"/><path class="akio1qbfs wm-k"/><path class="csk7ci11l wm-k"/><path class="aw_25foxk wm-a"/></g>`,
		"fallback": "withicons-retro:hotel",
	});
}

export default Component;
