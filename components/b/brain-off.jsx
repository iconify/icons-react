import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vjfhkc1uk.css';
import '../../css/l/ljmstlbow.css';
import '../../css/o/oxa-u4b6t.css';
import '../../css/i/ian0lt9jm.css';
import '../../css/d/dooeab3it.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/w/wpsuk-bnn.css';
import '../../css/p/pt1iy_b8r.css';
import '../../css/q/qg2hz_y3x.css';
import '../../css/h/hyss3eb8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vjfhkc1uk"/><path class="ljmstlbow"/><path class="oxa-u4b6t"/><path class="ian0lt9jm"/><path class="dooeab3it"/><path class="sxs-rfblv"/><path class="wpsuk-bnn"/><path class="pt1iy_b8r"/><path class="qg2hz_y3x"/><path class="hyss3eb8u"/></g>`,
		"fallback": "kineticons:brain-off",
	});
}

export default Component;
