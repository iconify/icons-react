import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/x-a2xpm2g.css';
import '../../css/s/sa8azp-xt.css';
import '../../css/z/z29s6hutx.css';
import '../../css/m/mbqlp1w6k.css';
import '../../css/v/v9lqegrhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k x-a2xpm2g"/><path class="sa8azp-xt wm-a"/><path class="wm-shadow z29s6hutx"/><path class="mbqlp1w6k wm-k"/><path class="v9lqegrhv wm-a"/></g>`,
		"fallback": "withicons:a-arrow-up-engrave",
	});
}

export default Component;
