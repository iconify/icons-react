import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yf2ffx51d.css';
import '../../css/s/s9z1ebcsj.css';
import '../../css/v/vbmuvtb-q.css';
import '../../css/x/xlp0phbso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="yf2ffx51d"/><path class="s9z1ebcsj wm-a"/><path class="vbmuvtb-q wm-k"/><path class="wm-a xlp0phbso"/></g>`,
		"fallback": "withicons:pear-sketch",
	});
}

export default Component;
