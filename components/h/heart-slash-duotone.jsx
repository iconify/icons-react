import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mv304unii.css';
import '../../css/r/r2yagf3xq.css';
import '../../css/m/m_yrrfx-e.css';
import '../../css/h/h2zk0rbpc.css';
import '../../css/n/nj5_1jday.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mv304unii"/><path class="r2yagf3xq"/></g><path class="m_yrrfx-e"/><path class="h2zk0rbpc"/><path class="nj5_1jday"/></g>`,
		"fallback": "fmicon:heart-slash-duotone",
	});
}

export default Component;
