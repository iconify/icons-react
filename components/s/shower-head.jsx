import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/t/tcdwinbwx.css';
import '../../css/z/z3sjqdbua.css';
import '../../css/p/prw1ptb3c.css';
import '../../css/h/h-5abva2m.css';
import '../../css/m/m0y2kxbjl.css';
import '../../css/m/mz46zyb0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG6dRKxcqY" x1="0" x2="0" y1="2" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVGtGaGEbgh" x1="3.5" x2="20.5" y1="2" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path stroke="url(#SVGtGaGEbgh)" class="tcdwinbwx wm-k"/><path stroke="url(#SVGtGaGEbgh)" class="wm-k z3sjqdbua"/><path fill="url(#SVG6dRKxcqY)" stroke="url(#SVGtGaGEbgh)" class="prw1ptb3c wm-k"/><path stroke="url(#SVGtGaGEbgh)" class="h-5abva2m wm-k"/><path class="m0y2kxbjl wm-k"/><path stroke="url(#SVGtGaGEbgh)" class="mz46zyb0o wm-s"/></g>`,
		"fallback": "withicons-lunar:shower-head",
	});
}

export default Component;
