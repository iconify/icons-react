import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/iq-0w3lru.css';
import '../../css/u/u7bf1kp2f.css';
import '../../css/j/jlymgb16z.css';
import '../../css/s/sn_vojb0c.css';
import '../../css/c/cp7f7pboz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGJggssbsh" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="iq-0w3lru"/><path class="u7bf1kp2f"/><path class="jlymgb16z"/></mask><g mask="url(#SVGJggssbsh)"><path class="sn_vojb0c"/><path class="cp7f7pboz"/></g></g>`,
		"fallback": "kineticons:cat-filled",
	});
}

export default Component;
