import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/o/ogbyb3nee.css';
import '../../css/t/tmt7rk3my.css';
import '../../css/e/e68vgd0oa.css';
import '../../css/r/ru-j-cbod.css';
import '../../css/x/xtk27pb9m.css';
import '../../css/l/lzcag7huh.css';
import '../../css/m/mvccog45y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVG19H41c5k" cx="6.64" cy="5.86" r="22.25" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="ogbyb3nee wm-shadow"/><path fill="url(#SVGDCUexbkg)" class="tmt7rk3my wm-a"/><path fill="url(#SVG19H41c5k)" class="e68vgd0oa wm-k"/><path class="ru-j-cbod wm-k"/><path class="wm-shine xtk27pb9m"/><path class="lzcag7huh wm-s"/><path class="mvccog45y wm-s"/></g>`,
		"fallback": "withicons-rangoli:monitor-speaker",
	});
}

export default Component;
