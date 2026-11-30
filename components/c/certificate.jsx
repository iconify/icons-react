import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xd0jaac1o.css';
import '../../css/r/ry9a6ksrn.css';
import '../../css/b/b7retibla.css';
import '../../css/g/g9_x3sqrx.css';
import '../../css/w/wri66bbgk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xd0jaac1o"/><path class="ry9a6ksrn"/><path class="b7retibla"/><path class="g9_x3sqrx"/><path class="wri66bbgk"/></g>`,
		"fallback": "kineticons:certificate",
	});
}

export default Component;
