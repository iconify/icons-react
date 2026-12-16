import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/a/a2xdfb1wa.css';
import '../../css/l/luamh2n5n.css';
import '../../css/k/k99pjwbpb.css';
import '../../css/r/rjr5vibld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGXp94WqOw" x1="12" x2="16" y1="4" y2="16.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path class="a2xdfb1wa wm-k"/><path fill="url(#SVGXp94WqOw)" class="luamh2n5n wm-k"/><path class="k99pjwbpb wm-shine"/><path class="rjr5vibld wm-shine"/></g>`,
		"fallback": "withicons-utsav:drumstick",
	});
}

export default Component;
