import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/ls5x64ivf.css';
import '../../css/t/t1100-szw.css';
import '../../css/k/kvltzobod.css';
import '../../css/b/br86_r39r.css';
import '../../css/d/d8abqfbpc.css';
import '../../css/q/qrf-xln3k.css';
import '../../css/o/oaub4n-vv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ls5x64ivf wm-k"/><path class="t1100-szw wm-a"/><path class="kvltzobod wm-shadow"/><path class="br86_r39r wm-k"/><path class="d8abqfbpc wm-a"/><path class="qrf-xln3k wm-k"/><path class="oaub4n-vv wm-a"/></g>`,
		"fallback": "withicons:blinds-engrave",
	});
}

export default Component;
