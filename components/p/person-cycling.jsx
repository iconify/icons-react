import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/o/o_ar5ebcb.css';
import '../../css/g/g17nkbpsz.css';
import '../../css/m/m5l5k3bem.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGv2fn4dUM" x1="9" x2="15" y1="1.52" y2="21.98" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGv2fn4dUM)" class="o_ar5ebcb"/><path class="g17nkbpsz wm-a"/><path class="m5l5k3bem wm-shine"/></g>`,
		"fallback": "withicons-utsav:person-cycling",
	});
}

export default Component;
