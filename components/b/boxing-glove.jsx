import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/z/zuie-pjhw.css';
import '../../css/t/t69urpbzj.css';
import '../../css/k/k5r2p4baw.css';
import '../../css/z/z1h1x1buf.css';
import '../../css/o/ow5s84slv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG7yGGVdzy" x1="3.51" x2="20.5" y1="1.5" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVG7yGGVdzy)" class="wm-k zuie-pjhw"/><path class="t69urpbzj wm-shine"/><path class="k5r2p4baw wm-shine"/><path class="wm-shine z1h1x1buf"/><path class="ow5s84slv wm-shine"/></g>`,
		"fallback": "withicons-lunar:boxing-glove",
	});
}

export default Component;
