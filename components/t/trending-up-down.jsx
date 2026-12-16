import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/b/b7dr8bbqf.css';
import '../../css/o/oblldzb7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGciOlhdAm" x1="8.75" x2="14.75" y1="4.52" y2="19.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGciOlhdAm)" class="b7dr8bbqf"/><path class="oblldzb7x wm-shine"/></g>`,
		"fallback": "withicons-utsav:trending-up-down",
	});
}

export default Component;
