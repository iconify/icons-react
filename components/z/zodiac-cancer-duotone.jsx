import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/o/o43klu6po.css';
import '../../css/n/noboa1m5o.css';
import '../../css/u/ucwx-eb5j.css';
import '../../css/l/lf8zaq_2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="o43klu6po"/><path class="noboa1m5o"/><path class="ucwx-eb5j"/><path class="lf8zaq_2d"/></g>`,
		"fallback": "kineticons:zodiac-cancer-duotone",
	});
}

export default Component;
