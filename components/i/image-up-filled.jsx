import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r0xhsq4dx.css';
import '../../css/b/bro-cvv4o.css';
import '../../css/s/sqfdws_dg.css';
import '../../css/t/tqi_kabmz.css';
import '../../css/r/r-her30kp.css';
import '../../css/i/iw0wvnbvc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r0xhsq4dx"/><path class="bro-cvv4o"/><path class="sqfdws_dg"/><path class="tqi_kabmz"/><path class="r-her30kp"/><path class="iw0wvnbvc"/></g>`,
		"fallback": "kineticons:image-up-filled",
	});
}

export default Component;
