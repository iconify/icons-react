import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/j/js08r9pmd.css';
import '../../css/t/tiv9ykb5f.css';
import '../../css/q/qjgw4cbaq.css';
import '../../css/c/c1n01zq8t.css';
import '../../css/x/xvmef3bva.css';
import '../../css/x/xypsakxls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG3f6c3bFL" x1="10.5" x2="14.5" y1="2.5" y2="20" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="js08r9pmd wm-k"/><path class="tiv9ykb5f wm-deco"/><path fill="url(#SVG3f6c3bFL)" class="qjgw4cbaq wm-k"/><path class="c1n01zq8t wm-shadow"/><path class="wm-shine xvmef3bva"/><path class="wm-shine xypsakxls"/></g>`,
		"fallback": "withicons-valentine:list-start",
	});
}

export default Component;
