import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/a/a0devuk2u.css';
import '../../css/t/tp0y-14nb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="a0devuk2u"/><path transform="matrix(.52 0 0 .52 5.76 5.76)" class="tp0y-14nb"/></g>`,
		"fallback": "kubai-line:square-chevron-right",
	});
}

export default Component;
