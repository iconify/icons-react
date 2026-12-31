import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e2g_7qzcv.css';
import '../../css/y/y-jqlnmok.css';
import '../../css/i/i8__78bqh.css';
import '../../css/l/loq00kbvz.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/p/p9pcfbvwv.css';
import '../../css/r/rmcmhnbeo.css';
import '../../css/l/lh4ialbfr.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<linearGradient id="SVGyUjDXdmh" x1="48" x2="464" y1="32" y2="480" gradientUnits="userSpaceOnUse"><stop offset="0" class="e2g_7qzcv"/><stop offset=".5" class="y-jqlnmok"/><stop offset="1" class="i8__78bqh"/></linearGradient><rect fill="url(#SVGyUjDXdmh)" class="loq00kbvz"/><linearGradient id="SVGVmiOBcpd" x1="256" x2="256" y2="320" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset="1" class="stui2mbih"/></linearGradient><path fill="url(#SVGVmiOBcpd)" class="p9pcfbvwv"/><path class="rmcmhnbeo"/><path class="lh4ialbfr"/>`,
		"fallback": "selfhst:lazybackup",
	});
}

export default Component;
