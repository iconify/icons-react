import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/p/pytt25bkh.css';
import '../../css/v/vlyc7xbkn.css';
import '../../css/y/ykiij0r0s.css';
import '../../css/z/zh40e8b3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGRlhuzCkJ" x1="9" x2="15" y1="1.52" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGRlhuzCkJ)" class="pytt25bkh"/><path class="vlyc7xbkn wm-shine"/><path class="wm-shine ykiij0r0s"/><path class="wm-shine zh40e8b3c"/></g>`,
		"fallback": "withicons-utsav:book-heart",
	});
}

export default Component;
