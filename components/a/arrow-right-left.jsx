import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vts8luguz.css';
import '../../css/b/bdh_yppki.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/a/ackqa5buo.css';
import '../../css/o/o3l10mb3t.css';
import '../../css/a/agt5bbb9i.css';
import '../../css/f/fjs12_66g.css';
import '../../css/l/l4cj8vbsk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGBMCxJdLQ" x1="2" x2="13" y1="2.52" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset=".3" class="vts8luguz"/><stop offset="1" class="bdh_yppki"/></linearGradient><linearGradient id="SVGfV9LFdaZ" x1="0" x2="0" y1="1.23" y2="6.95" gradientUnits="userSpaceOnUse"><stop offset=".25" class="vc--wpv5i"/><stop offset="1" class="ackqa5buo"/></linearGradient></defs><path class="o3l10mb3t"/><path fill="url(#SVGBMCxJdLQ)" class="agt5bbb9i wm-shine"/><path class="fjs12_66g wm-deco"/><path fill="url(#SVGfV9LFdaZ)" class="l4cj8vbsk wm-deco"/></g>`,
		"fallback": "withicons-christmas:arrow-right-left",
	});
}

export default Component;
