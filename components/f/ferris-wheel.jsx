import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/a/assanbc6c.css';
import '../../css/a/ajnuohb4y.css';
import '../../css/z/zff31k7hi.css';
import '../../css/g/gi7ydibak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG5KZKze8E" x1="9" x2="15" y1="1.03" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVG5KZKze8E)" class="assanbc6c"/><path class="ajnuohb4y wm-shine"/><path class="wm-shine zff31k7hi"/><path class="gi7ydibak wm-shine"/></g>`,
		"fallback": "withicons-utsav:ferris-wheel",
	});
}

export default Component;
