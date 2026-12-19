import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/coyo_d80e.css';
import '../../css/g/g7aykfbuh.css';
import '../../css/u/up2wugy9l.css';
import '../../css/t/t-nuxirib.css';
import '../../css/v/vbqz91bxh.css';
import '../../css/v/vid44y-wl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="coyo_d80e"/><path class="g7aykfbuh"/><path class="up2wugy9l"/></g><path class="t-nuxirib"/><path class="vbqz91bxh"/><path class="vid44y-wl"/></g>`,
		"fallback": "fmicon:coin-duotone",
	});
}

export default Component;
