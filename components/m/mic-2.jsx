import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/c/ca6d-ab7v.css';
import '../../css/t/t3oo_zkbv.css';
import '../../css/r/rb2a4kb2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGU6LuNbgx" x1="9.01" x2="15.01" y1="1.52" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGU6LuNbgx)" class="ca6d-ab7v"/><path class="t3oo_zkbv wm-a"/><path class="rb2a4kb2p wm-shine"/></g>`,
		"fallback": "withicons-utsav:mic-2",
	});
}

export default Component;
