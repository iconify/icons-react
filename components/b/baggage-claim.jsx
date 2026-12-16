import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/i/i70-h_bnm.css';
import '../../css/c/c7pv4xbml.css';
import '../../css/k/kms3ww1ap.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGIS2wpxft" x1="9" x2="15" y1="4" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGIS2wpxft)" class="i70-h_bnm"/><path class="c7pv4xbml wm-a"/><path class="kms3ww1ap wm-shine"/></g>`,
		"fallback": "withicons-utsav:baggage-claim",
	});
}

export default Component;
