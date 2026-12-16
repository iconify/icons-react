import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/lnxtzxh1a.css';
import '../../css/v/vfmfabckk.css';
import '../../css/q/qadzjl4bq.css';
import '../../css/o/ol60j4fmr.css';
import '../../css/f/f5cf9ixua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="lnxtzxh1a wm-k"/><path class="vfmfabckk wm-s"/><path class="qadzjl4bq wm-shadow"/><path class="ol60j4fmr wm-k"/><path class="f5cf9ixua wm-s"/></g>`,
		"fallback": "withicons:user-round-check-engrave",
	});
}

export default Component;
