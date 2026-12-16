import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/j/jzuljonsr.css';
import '../../css/n/nu2bl8muq.css';
import '../../css/a/avv57n7ml.css';
import '../../css/y/y4cu_dbtw.css';
import '../../css/q/qgy5pk9kf.css';
import '../../css/a/ac14e8btt.css';
import '../../css/s/sexhpbhgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGmQgnF2PD" x1="8" x2="16" y1="5" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path class="jzuljonsr wm-k"/><path class="nu2bl8muq wm-k"/><path fill="url(#SVGmQgnF2PD)" class="avv57n7ml wm-k"/><path class="wm-shine y4cu_dbtw"/><path fill="url(#SVGmQgnF2PD)" class="qgy5pk9kf wm-k"/><path class="ac14e8btt wm-k"/><path class="sexhpbhgu wm-deco"/></g>`,
		"fallback": "withicons-utsav:playground",
	});
}

export default Component;
