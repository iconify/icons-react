import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/r/rpi0_nb0c.css';
import '../../css/i/i_vw1zb6b.css';
import '../../css/s/ssrcrig4d.css';
import '../../css/v/vbuec_bwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="rpi0_nb0c"/><path class="i_vw1zb6b"/><path class="ssrcrig4d"/><path class="vbuec_bwk"/></g>`,
		"fallback": "fmicon:ankr-ankr",
	});
}

export default Component;
