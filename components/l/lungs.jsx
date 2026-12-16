import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/y8u9brb1b.css';
import '../../css/p/pfufy7zri.css';
import '../../css/i/iuupc4bca.css';
import '../../css/m/m3dicw_pu.css';
import '../../css/g/g-xi776ni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow y8u9brb1b"/><path class="pfufy7zri wm-shadow"/><path class="iuupc4bca"/><path class="m3dicw_pu"/><path class="g-xi776ni"/></g>`,
		"fallback": "withicons-brutal:lungs",
	});
}

export default Component;
