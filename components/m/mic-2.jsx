import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/d/dn04068jh.css';
import '../../css/o/olhcnsr9l.css';
import '../../css/t/tsvmd9f9w.css';
import '../../css/v/v7err5one.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGycNcLddX" x1="0" x2="0" y1="1.51" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVGmcxTIeNC" x1="6" x2="18" y1="1.51" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGycNcLddX)" stroke="url(#SVGmcxTIeNC)" class="dn04068jh wm-k"/><path fill="url(#SVGmcxTIeNC)" class="olhcnsr9l wm-a"/><path class="tsvmd9f9w wm-shine"/><path class="v7err5one wm-shine"/></g>`,
		"fallback": "withicons-lunar:mic-2",
	});
}

export default Component;
