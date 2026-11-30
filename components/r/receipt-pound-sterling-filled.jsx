import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/ftqi1pb8o.css';
import '../../css/y/y1mr7quic.css';
import '../../css/x/xuccf1bca.css';
import '../../css/u/utm_nybnz.css';
import '../../css/k/kgj-2cc9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGiPybfd4e" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ftqi1pb8o"/><path class="y1mr7quic"/><path class="xuccf1bca"/></mask><g mask="url(#SVGiPybfd4e)"><path class="utm_nybnz"/><path class="kgj-2cc9w"/></g></g>`,
		"fallback": "kineticons:receipt-pound-sterling-filled",
	});
}

export default Component;
