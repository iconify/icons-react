import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/psk23pi3k.css';
import '../../css/r/r8k_5xbhf.css';
import '../../css/h/h786sxbry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="psk23pi3k"/><path class="r8k_5xbhf"/><path class="h786sxbry"/></g>`,
		"fallback": "kubai-line:align-end-vertical",
	});
}

export default Component;
