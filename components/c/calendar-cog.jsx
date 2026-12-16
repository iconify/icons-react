import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/x/x8mlsqbzq.css';
import '../../css/w/wx8-rxbhs.css';
import '../../css/n/nxkhe6b-x.css';
import '../../css/c/csv31bbei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGMaoGSdwI" x1="0" x2="0" y1="2" y2="22.74" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVGFgwPQbaX" x1="2" x2="22" y1="2" y2="22.74" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGMaoGSdwI)" stroke="url(#SVGFgwPQbaX)" class="wm-k x8mlsqbzq"/><path fill="url(#SVGFgwPQbaX)" class="wm-a wx8-rxbhs"/><path class="nxkhe6b-x wm-shine"/><path class="csv31bbei wm-shine"/></g>`,
		"fallback": "withicons-lunar:calendar-cog",
	});
}

export default Component;
