import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/g/gpl0wrbmr.css';
import '../../css/t/twrkpbp5f.css';
import '../../css/e/e-9gszblm.css';
import '../../css/s/sxh8v6g1h.css';
import '../../css/n/n8frrqb7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGkFkiRbNO" x1="2.6" x2="21.4" y1="2.1" y2="21.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient><linearGradient id="SVG1Xi2xdhP" x1="6.4" x2="17.6" y1="1.9" y2="22.1" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path class="gpl0wrbmr wm-a"/><path fill="url(#SVGkFkiRbNO)" class="twrkpbp5f wm-a"/><path class="e-9gszblm wm-k"/><path class="sxh8v6g1h wm-k"/><path fill="url(#SVG1Xi2xdhP)" class="n8frrqb7c wm-k"/></g>`,
		"fallback": "withicons-suite:arrow-down-up",
	});
}

export default Component;
