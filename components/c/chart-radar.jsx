import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vts8luguz.css';
import '../../css/b/bdh_yppki.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/a/ackqa5buo.css';
import '../../css/q/qzmtvyb1d.css';
import '../../css/x/xl9znibml.css';
import '../../css/o/osgrk8bnt.css';
import '../../css/n/n-5daybsb.css';
import '../../css/t/tdspapb3j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGUy7nbbAR" x1="2.5" x2="12.95" y1="2.52" y2="20.75" gradientUnits="userSpaceOnUse"><stop offset=".3" class="vts8luguz"/><stop offset="1" class="bdh_yppki"/></linearGradient><linearGradient id="SVGn1ctueYP" x1="0" x2="0" y1="1.2" y2="9.67" gradientUnits="userSpaceOnUse"><stop offset=".25" class="vc--wpv5i"/><stop offset="1" class="ackqa5buo"/></linearGradient></defs><path class="qzmtvyb1d"/><path fill="url(#SVGUy7nbbAR)" class="wm-shine xl9znibml"/><path class="osgrk8bnt wm-deco"/><path fill="url(#SVGn1ctueYP)" class="n-5daybsb wm-deco"/><path class="tdspapb3j wm-deco"/></g>`,
		"fallback": "withicons-christmas:chart-radar",
	});
}

export default Component;
