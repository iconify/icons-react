import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/a/a0devuk2u.css';
import '../../css/r/roh3q6b2z.css';
import '../../css/z/zi5kysodw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="a0devuk2u"/><path transform="matrix(.46 0 0 .46 6.48 6.48)" class="roh3q6b2z"/><path transform="matrix(.46 0 0 .46 6.48 6.48)" class="zi5kysodw"/></g>`,
		"fallback": "kubai-line:key-square",
	});
}

export default Component;
