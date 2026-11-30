import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cumfr-bgm.css';
import '../../css/t/t21e53h_b.css';
import '../../css/m/mqlwc-ups.css';
import '../../css/i/iglvfzb0e.css';
import '../../css/t/tf-wl_bdz.css';
import '../../css/f/f595y95rk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cumfr-bgm"/><path class="t21e53h_b"/><path class="mqlwc-ups"/><path class="iglvfzb0e"/><path class="tf-wl_bdz"/><path class="f595y95rk"/></g>`,
		"fallback": "kineticons:grip-vertical",
	});
}

export default Component;
