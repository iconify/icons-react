import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/r/rbzsjgb9b.css';
import '../../css/v/vnhz_cccm.css';
import '../../css/m/m6i1n549r.css';
import '../../css/v/v4g_urboa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="rbzsjgb9b"/><path class="vnhz_cccm"/><path class="m6i1n549r"/><path class="v4g_urboa"/></g>`,
		"fallback": "kineticons:panel-right-dashed-duotone",
	});
}

export default Component;
