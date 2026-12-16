import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/w/wk7e6l79d.css';
import '../../css/i/ij0wggl_e.css';
import '../../css/h/hcf2xccco.css';
import '../../css/d/d4-pi_guo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGXzKUvdfl" x1="0" x2="0" y1="1.51" y2="20.98" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVGP7W1vcNH" x1="2" x2="22" y1="1.51" y2="20.98" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGXzKUvdfl)" stroke="url(#SVGP7W1vcNH)" class="wk7e6l79d wm-k"/><path fill="url(#SVGP7W1vcNH)" class="ij0wggl_e wm-a"/><path class="hcf2xccco wm-shine"/><path class="d4-pi_guo wm-shine"/></g>`,
		"fallback": "withicons-lunar:cake-slice",
	});
}

export default Component;
