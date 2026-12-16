import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/u_rs-acqu.css';
import '../../css/k/khj2usbjr.css';
import '../../css/h/hezz_pb_v.css';
import '../../css/r/r5jckzb0s.css';
import '../../css/s/shej8zj-i.css';
import '../../css/w/wo89xnbgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="u_rs-acqu"/><path class="khj2usbjr"/><path class="hezz_pb_v wm-shine"/><path class="r5jckzb0s wm-k"/><path class="shej8zj-i wm-a"/><path class="wm-deco wo89xnbgv"/></g>`,
		"fallback": "withicons-kawaii:milk",
	});
}

export default Component;
