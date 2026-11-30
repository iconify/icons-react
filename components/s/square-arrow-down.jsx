import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/a/a0devuk2u.css';
import '../../css/m/msi2syp-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="a0devuk2u"/><path transform="matrix(.5 0 0 .5 6 6)" class="msi2syp-i"/></g>`,
		"fallback": "kubai-line:square-arrow-down",
	});
}

export default Component;
