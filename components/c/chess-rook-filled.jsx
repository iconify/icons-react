import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/sm0h_acle.css';
import '../../css/b/b61qmzawb.css';
import '../../css/m/mwvjoccpw.css';
import '../../css/v/vdukwebbj.css';
import '../../css/q/qo6t2np7w.css';
import '../../css/a/ax0y5yb0y.css';
import '../../css/b/bs15dibot.css';
import '../../css/a/a10_tg9dy.css';
import '../../css/h/hfx4_ub0e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGpkCq8cFw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="sm0h_acle"/><path class="b61qmzawb"/><path class="mwvjoccpw"/></mask><g mask="url(#SVGpkCq8cFw)"><path class="vdukwebbj"/><path class="qo6t2np7w"/><path class="ax0y5yb0y"/></g><path class="bs15dibot"/><path class="a10_tg9dy"/><path class="hfx4_ub0e"/></g>`,
		"fallback": "kineticons:chess-rook-filled",
	});
}

export default Component;
