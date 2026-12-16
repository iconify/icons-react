import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/ca4gcdcmf.css';
import '../../css/m/mmu5bgbia.css';
import '../../css/g/giq5yqn9i.css';
import '../../css/g/g27z-ccge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ca4gcdcmf"/><path class="mmu5bgbia wm-a"/><path class="giq5yqn9i wm-k"/><path class="g27z-ccge wm-a"/></g>`,
		"fallback": "withicons:badge-plus-sketch",
	});
}

export default Component;
