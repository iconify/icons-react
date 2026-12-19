import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/a/a0fa_8sid.css';
import '../../css/u/uc-7bcb3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="a0fa_8sid"/><path class="uc-7bcb3p"/></g>`,
		"fallback": "fmicon:tag",
	});
}

export default Component;
