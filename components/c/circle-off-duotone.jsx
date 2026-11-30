import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n6b-qtb2y.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/w/wlnpkzbea.css';
import '../../css/f/ftxrmu3gb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n6b-qtb2y"/><path class="sxs-rfblv"/><path class="wlnpkzbea"/><path class="ftxrmu3gb"/></g>`,
		"fallback": "kineticons:circle-off-duotone",
	});
}

export default Component;
