import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/d/dnclr8bim.css';
import '../../css/j/jsjyksb1f.css';
import '../../css/c/cefaqtbcv.css';
import '../../css/o/opl-pfboo.css';
import '../../css/v/vtqcrnb-c.css';
import '../../css/m/my7_39bhz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG16vwdeVg" x1="2" x2="23.39" y1="4" y2="22.49" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path class="dnclr8bim wm-k"/><path stroke="url(#SVG16vwdeVg)" class="jsjyksb1f wm-s"/><path class="cefaqtbcv wm-shine"/><path class="opl-pfboo wm-shine"/><path class="vtqcrnb-c wm-shine"/><path class="my7_39bhz wm-shine"/></g>`,
		"fallback": "withicons-lunar:folder-pen",
	});
}

export default Component;
