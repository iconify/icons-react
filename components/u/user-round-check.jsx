import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/y/yb7ktjblb.css';
import '../../css/n/n_agcxybq.css';
import '../../css/h/h3nfpcbjc.css';
import '../../css/c/cqom7gbiv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGBLDXvdHo" x1="0" x2="0" y1="-44.65" y2="75.35" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGT32cwd2U" x1="1.1" x2="15.9" y1="2.8" y2="21.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGBLDXvdHo)" class="wm-shadow yb7ktjblb"/><path class="n_agcxybq wm-k"/><path fill="url(#SVGT32cwd2U)" class="h3nfpcbjc wm-k"/><path class="cqom7gbiv wm-s"/></g>`,
		"fallback": "withicons-suite:user-round-check",
	});
}

export default Component;
