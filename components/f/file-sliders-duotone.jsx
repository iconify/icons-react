import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oge_lhbou.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/l/l0v-b4kbr.css';
import '../../css/e/exzox6mth.css';
import '../../css/q/qtxvlht3c.css';
import '../../css/p/pk5zo_b2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oge_lhbou"/><path class="oge_lhbou"/><path class="boz1ay-3b"/><path class="l0v-b4kbr"/><path class="exzox6mth"/><path class="qtxvlht3c"/><path class="pk5zo_b2x"/></g>`,
		"fallback": "kineticons:file-sliders-duotone",
	});
}

export default Component;
