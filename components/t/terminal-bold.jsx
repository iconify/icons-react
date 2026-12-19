import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fng6irbns.css';
import '../../css/y/yqfyypb4i.css';
import '../../css/m/m1chjjb9u.css';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/io_zorbgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGar7B1cOK" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="yqfyypb4i"/><path class="m1chjjb9u"/></mask><g mask="url(#SVGar7B1cOK)" class="ft5dv1b6b"><path class="io_zorbgs"/></g>`,
		"fallback": "fmicon:terminal-bold",
	});
}

export default Component;
