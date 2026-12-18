import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/t/tgdpy7w4h.css';
import '../../css/n/nzbkg4blc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="tgdpy7w4h"/><path class="nzbkg4blc"/></g>`,
		"fallback": "biskit:sun",
	});
}

export default Component;
