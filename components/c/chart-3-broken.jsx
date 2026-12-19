import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pn9d1jbtx.css';
import '../../css/m/mkrpvyb_o.css';
import '../../css/n/n95ae45lq.css';
import '../../css/l/lzwnn5fmy.css';
import '../../css/p/pw-e5zb0c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pn9d1jbtx"/><path class="mkrpvyb_o"/><path class="n95ae45lq"/><path class="lzwnn5fmy"/><path class="pw-e5zb0c"/></g>`,
		"fallback": "fmicon:chart-3-broken",
	});
}

export default Component;
