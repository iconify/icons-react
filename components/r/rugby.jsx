import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/l/ljpnpcwav.css';
import '../../css/u/uvsd2fo-m.css';
import '../../css/c/ci2uhtb4q.css';
import '../../css/v/ve35goh9e.css';
import '../../css/g/ghtxdbcob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGrCx4I7XK" x1="2.98" x2="21.02" y1="2.98" y2="21.02" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGrCx4I7XK)" class="ljpnpcwav wm-k"/><path class="uvsd2fo-m wm-shine"/><path class="ci2uhtb4q wm-shine"/><path class="ve35goh9e wm-shine"/><path class="ghtxdbcob wm-shine"/></g>`,
		"fallback": "withicons-lunar:rugby",
	});
}

export default Component;
