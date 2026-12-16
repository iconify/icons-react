import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/d/d0ggwtbxb.css';
import '../../css/j/jzsfswbku.css';
import '../../css/w/w-ifkbccq.css';
import '../../css/t/taybo3bzr.css';
import '../../css/c/c2tbzwb-c.css';
import '../../css/h/h-bzstbbu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGCNlvTbpr" x1="9" x2="15" y1="6" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGCNlvTbpr)" class="d0ggwtbxb wm-k"/><path fill="url(#SVGCNlvTbpr)" class="jzsfswbku wm-k"/><path class="w-ifkbccq wm-shine"/><path class="taybo3bzr wm-k"/><path class="c2tbzwb-c wm-deco"/><path class="h-bzstbbu wm-k"/></g>`,
		"fallback": "withicons-utsav:castle",
	});
}

export default Component;
