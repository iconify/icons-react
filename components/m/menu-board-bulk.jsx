import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wzlpbdc_v.css';
import '../../css/k/kw5ig5lnj.css';
import '../../css/p/plj7g7b8x.css';
import '../../css/t/ts_rhon9c.css';
import '../../css/d/djv8w3ydt.css';
import '../../css/e/exsaw9t1f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wzlpbdc_v"/><path class="kw5ig5lnj"/><path class="plj7g7b8x"/><path class="ts_rhon9c"/><path class="djv8w3ydt"/><path class="exsaw9t1f"/></g>`,
		"fallback": "fmicon:menu-board-bulk",
	});
}

export default Component;
