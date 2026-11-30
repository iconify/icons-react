import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/i34ecroqs.css';
import '../../css/c/ct4zl7bxn.css';
import '../../css/l/lmdec0t2a.css';
import '../../css/l/l2n8eznpc.css';
import '../../css/n/n3lu8jj2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGS10TdLOj" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i34ecroqs"/></mask><g mask="url(#SVGS10TdLOj)"><path class="ct4zl7bxn"/><path class="lmdec0t2a"/><path class="l2n8eznpc"/></g><path class="n3lu8jj2b"/></g>`,
		"fallback": "kineticons:tablet-phone-filled",
	});
}

export default Component;
