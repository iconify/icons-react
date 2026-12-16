import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vts8luguz.css';
import '../../css/b/bdh_yppki.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/a/ackqa5buo.css';
import '../../css/q/qr2r529kw.css';
import '../../css/e/euualzbau.css';
import '../../css/b/b80n5kbnh.css';
import '../../css/z/z9q2t5bkj.css';
import '../../css/g/gv0i9tscs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGZfMAXbEA" x1="2.5" x2="12.95" y1="2.01" y2="22" gradientUnits="userSpaceOnUse"><stop offset=".3" class="vts8luguz"/><stop offset="1" class="bdh_yppki"/></linearGradient><linearGradient id="SVGG1GCMdkF" x1="0" x2="0" y1=".46" y2="17.01" gradientUnits="userSpaceOnUse"><stop offset=".25" class="vc--wpv5i"/><stop offset="1" class="ackqa5buo"/></linearGradient></defs><path class="qr2r529kw"/><path fill="url(#SVGZfMAXbEA)" class="euualzbau wm-shine"/><path class="b80n5kbnh wm-deco"/><path fill="url(#SVGG1GCMdkF)" class="wm-deco z9q2t5bkj"/><path class="gv0i9tscs wm-deco"/></g>`,
		"fallback": "withicons-christmas:arrow-down-up",
	});
}

export default Component;
