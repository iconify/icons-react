import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/w/wley89kin.css';
import '../../css/e/eer34vbvr.css';
import '../../css/v/vjjf2kdnr.css';
import '../../css/m/mmz6gac4r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGKBWsPbHP" x1="8.99" x2="14.99" y1="4.5" y2="20.48" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGKBWsPbHP)" class="wley89kin"/><path class="eer34vbvr wm-shine"/><path class="vjjf2kdnr wm-shine"/><path class="mmz6gac4r wm-shine"/></g>`,
		"fallback": "withicons-utsav:shoe",
	});
}

export default Component;
