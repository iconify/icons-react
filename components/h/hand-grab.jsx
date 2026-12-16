import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/v/ve2gtq-hk.css';
import '../../css/o/ocyftlbjv.css';
import '../../css/r/rad2h419t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGav1BScfR" x1="9" x2="15" y1="4.91" y2="23" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGav1BScfR)" class="ve2gtq-hk"/><path class="ocyftlbjv wm-a"/><path class="rad2h419t wm-shine"/></g>`,
		"fallback": "withicons-utsav:hand-grab",
	});
}

export default Component;
