import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a8xf8m37h.css';
import '../../css/w/wzbtc512b.css';
import '../../css/s/s_oksbbea.css';
import '../../css/a/a7q6c4kdg.css';
import '../../css/y/y6e3kecwn.css';
import '../../css/z/z6lc7cbhb.css';
import '../../css/u/uo_t3hg_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="a8xf8m37h"/><path class="wzbtc512b"/><path class="s_oksbbea"/><path class="a7q6c4kdg"/><path class="y6e3kecwn"/><path class="z6lc7cbhb"/><path class="uo_t3hg_y"/><path class="wzbtc512b"/></g>`,
		"fallback": "kineticons:banknote-arrow-down-duotone",
	});
}

export default Component;
