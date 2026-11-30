import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/sq1-fq9-v.css';
import '../../css/u/u7bf1kp2f.css';
import '../../css/i/iq-0w3lru.css';
import '../../css/k/kd2p_4b0y.css';
import '../../css/v/v-h7bx_fn.css';
import '../../css/a/anw9-17dm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGDcgh6dZs" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="sq1-fq9-v"/><path class="u7bf1kp2f"/><path class="iq-0w3lru"/></mask><g mask="url(#SVGDcgh6dZs)"><path class="kd2p_4b0y"/></g><path class="v-h7bx_fn"/><path class="anw9-17dm"/></g>`,
		"fallback": "kineticons:dog-filled",
	});
}

export default Component;
