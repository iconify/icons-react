import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/g/gbvvusjix.css';
import '../../css/f/fz4obybpp.css';
import '../../css/c/chibt4b2o.css';
import '../../css/e/e8dhh6bat.css';
import '../../css/r/rcp4_rbgh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGWt79teiF" x1="4.1" x2="19.9" y1="4.1" y2="19.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient><linearGradient id="SVGsqfQFdEF" x1="3.9" x2="20.1" y1="3.9" y2="20.1" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path class="gbvvusjix wm-a"/><path fill="url(#SVGWt79teiF)" class="fz4obybpp wm-a"/><path class="chibt4b2o wm-k"/><path class="e8dhh6bat wm-k"/><path fill="url(#SVGsqfQFdEF)" class="rcp4_rbgh wm-k"/></g>`,
		"fallback": "withicons-suite:move-diagonal",
	});
}

export default Component;
