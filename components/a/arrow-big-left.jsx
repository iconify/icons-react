import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vts8luguz.css';
import '../../css/b/bdh_yppki.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/a/ackqa5buo.css';
import '../../css/x/xs7flbbzv.css';
import '../../css/f/fgsl7yb_n.css';
import '../../css/c/cl7mvmo3f.css';
import '../../css/v/v11h8qbev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG5zNQDd9e" x1="1.5" x2="12.78" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset=".3" class="vts8luguz"/><stop offset="1" class="bdh_yppki"/></linearGradient><linearGradient id="SVGpBjFLdDF" x1="0" x2="0" y1=".72" y2="11.29" gradientUnits="userSpaceOnUse"><stop offset=".25" class="vc--wpv5i"/><stop offset="1" class="ackqa5buo"/></linearGradient></defs><path class="xs7flbbzv"/><path fill="url(#SVG5zNQDd9e)" class="fgsl7yb_n wm-shine"/><path class="cl7mvmo3f wm-deco"/><path fill="url(#SVGpBjFLdDF)" class="v11h8qbev wm-deco"/></g>`,
		"fallback": "withicons-christmas:arrow-big-left",
	});
}

export default Component;
