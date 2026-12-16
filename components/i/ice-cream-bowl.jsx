import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/q/q54awqqro.css';
import '../../css/s/segznac2z.css';
import '../../css/f/fwn7dbbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGz2PzmeSt" x1="9" x2="15" y1="5.39" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGz2PzmeSt)" class="q54awqqro"/><path class="segznac2z wm-a"/><path class="fwn7dbbjc wm-shine"/></g>`,
		"fallback": "withicons-utsav:ice-cream-bowl",
	});
}

export default Component;
