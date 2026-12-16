import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/a/ahy8eyb0p.css';
import '../../css/x/xsr1rtb_t.css';
import '../../css/z/zypps4qqd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGBsRmKeFE" x1="9" x2="15" y1="4.5" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGBsRmKeFE)" class="ahy8eyb0p"/><path class="wm-a xsr1rtb_t"/><path class="wm-shine zypps4qqd"/></g>`,
		"fallback": "withicons-utsav:chart-waterfall",
	});
}

export default Component;
