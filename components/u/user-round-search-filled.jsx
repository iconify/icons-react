import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v7l6wkb4h.css';
import '../../css/o/ogze2h14d.css';
import '../../css/j/jftc9fpkx.css';
import '../../css/i/iu9ih40_r.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/l/lfg29bdov.css';
import '../../css/o/olhab5cvt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v7l6wkb4h"/><path class="ogze2h14d"/><path class="jftc9fpkx"/><path class="iu9ih40_r"/><path class="n73pbuwgr"/><path class="lfg29bdov"/><path class="olhab5cvt"/></g>`,
		"fallback": "kineticons:user-round-search-filled",
	});
}

export default Component;
