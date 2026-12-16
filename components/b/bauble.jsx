import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/ar28v2byi.css';
import '../../css/u/utc_3vd8o.css';
import '../../css/r/r-f15_5os.css';
import '../../css/m/muea836fz.css';
import '../../css/t/tb9cugbae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ar28v2byi wm-shadow"/><path class="utc_3vd8o wm-k"/><path class="r-f15_5os wm-k"/><path class="muea836fz wm-shine"/><path class="tb9cugbae wm-k"/></g>`,
		"fallback": "withicons-retro:bauble",
	});
}

export default Component;
