import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yaj7m7bdf.css';
import '../../css/o/o3qzk-b-j.css';
import '../../css/i/i5mu1-mdd.css';
import '../../css/s/sgn_bmkoh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k yaj7m7bdf"/><path class="o3qzk-b-j wm-k"/><path class="i5mu1-mdd wm-k"/><path class="sgn_bmkoh wm-s"/></g>`,
		"fallback": "withicons:pichkari-sketch",
	});
}

export default Component;
