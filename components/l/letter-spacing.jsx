import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q-g9dub4w.css';
import '../../css/x/xhifefboz.css';
import '../../css/p/psk23pi3k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q-g9dub4w"/><path class="xhifefboz"/><path class="psk23pi3k"/></g>`,
		"fallback": "kubai-line:letter-spacing",
	});
}

export default Component;
