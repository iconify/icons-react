import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/ehy9g_b8z.css';
import '../../css/d/dkutmyhuj.css';
import '../../css/a/ab7q8dxpv.css';
import '../../css/r/rk0qx2c4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ehy9g_b8z"/><path class="dkutmyhuj wm-a"/><path class="ab7q8dxpv wm-k"/><path class="rk0qx2c4q wm-a"/></g>`,
		"fallback": "withicons:chart-bubble-sketch",
	});
}

export default Component;
