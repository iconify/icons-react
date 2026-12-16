import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/uyyl9tyoq.css';
import '../../css/y/yifxxdboj.css';
import '../../css/f/f5ejbd6vb.css';
import '../../css/t/tc_33k29k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="uyyl9tyoq"/><path class="wm-s yifxxdboj"/><path class="f5ejbd6vb wm-k"/><path class="tc_33k29k wm-s"/></g>`,
		"fallback": "withicons:phone-plus-sketch",
	});
}

export default Component;
