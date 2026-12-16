import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/z/zdwyu23yk.css';
import '../../css/k/kjn2embzj.css';
import '../../css/g/g39l5xb7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGphOrge2o" x1="0" x2="0" y1="4" y2="22.51" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVGWthdqdKl" x1="1.51" x2="22.5" y1="4" y2="22.51" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGphOrge2o)" stroke="url(#SVGWthdqdKl)" class="wm-k zdwyu23yk"/><path fill="url(#SVGWthdqdKl)" class="kjn2embzj wm-a"/><path class="g39l5xb7g wm-shine"/></g>`,
		"fallback": "withicons-lunar:baggage-claim",
	});
}

export default Component;
