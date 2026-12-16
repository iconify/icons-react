import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/exwrc0-ch.css';
import '../../css/h/h4pa-7bvx.css';
import '../../css/m/mmu7a8iui.css';
import '../../css/o/o-l7yjrvq.css';
import '../../css/g/g_bsuu-an.css';
import '../../css/p/pniecgb-z.css';
import '../../css/g/gkb76ubwv.css';
import '../../css/w/wprbvwbow.css';
import '../../css/p/plhn2_jqk.css';
import '../../css/i/izbr4fb2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="exwrc0-ch"><path class="h4pa-7bvx wm-shadow"/><path class="mmu7a8iui wm-shadow"/><path class="o-l7yjrvq wm-shadow"/><path class="g_bsuu-an wm-shadow"/><path class="pniecgb-z wm-shadow"/><path class="gkb76ubwv wm-shadow"/><path class="wm-k wprbvwbow"/><path class="plhn2_jqk wm-k"/><path class="izbr4fb2m wm-k"/></g>`,
		"fallback": "withicons-brutal:drumstick",
	});
}

export default Component;
