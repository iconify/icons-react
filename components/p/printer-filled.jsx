import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hc4ihsbjf.css';
import '../../css/x/xpsn_b74j.css';
import '../../css/u/u6tiscq0f.css';
import '../../css/z/zrrrkac1p.css';
import '../../css/n/ny1ap76hj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hc4ihsbjf"/><path class="xpsn_b74j"/><path class="u6tiscq0f"/><path class="zrrrkac1p"/><path class="ny1ap76hj"/></g>`,
		"fallback": "kineticons:printer-filled",
	});
}

export default Component;
