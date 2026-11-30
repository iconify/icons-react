import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/a/a0devuk2u.css';
import '../../css/f/fikbsib0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="a0devuk2u"/><path transform="matrix(.56 0 0 .56 5.28 5.28)" class="fikbsib0l"/></g>`,
		"fallback": "kubai-line:star-square",
	});
}

export default Component;
