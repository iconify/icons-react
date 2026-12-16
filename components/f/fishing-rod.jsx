import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/x/x1juepblm.css';
import '../../css/q/qqjq5wbsa.css';
import '../../css/z/zr-fkbpys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGQ7aDJcht" x1="8.25" x2="14.25" y1="2.5" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGQ7aDJcht)" class="x1juepblm"/><path class="qqjq5wbsa wm-a"/><path class="wm-shine zr-fkbpys"/></g>`,
		"fallback": "withicons-utsav:fishing-rod",
	});
}

export default Component;
