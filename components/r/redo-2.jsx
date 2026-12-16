import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/l/lmp8xvbpj.css';
import '../../css/q/q7tkq0l6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG97PKHbsi" x1="8.75" x2="14.75" y1="7.02" y2="18" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVG97PKHbsi)" class="lmp8xvbpj"/><path class="q7tkq0l6n wm-shine"/></g>`,
		"fallback": "withicons-utsav:redo-2",
	});
}

export default Component;
