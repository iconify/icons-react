import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/t/t10u40byl.css';
import '../../css/p/phi8mpjdh.css';
import '../../css/j/ju2i_hemf.css';
import '../../css/u/uvxa-fpia.css';
import '../../css/h/hlew4ib0p.css';
import '../../css/g/gvmvsxbyu.css';
import '../../css/d/d5kpj7p6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGtZHybddf" x1="10" x2="14" y1="2.52" y2="20.75" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="t10u40byl wm-k"/><path class="phi8mpjdh wm-deco"/><path class="ju2i_hemf wm-k"/><path fill="url(#SVGtZHybddf)" class="uvxa-fpia wm-k"/><path class="hlew4ib0p wm-shadow"/><path class="gvmvsxbyu wm-shine"/><path class="d5kpj7p6y wm-shine"/></g>`,
		"fallback": "withicons-valentine:chart-radar",
	});
}

export default Component;
