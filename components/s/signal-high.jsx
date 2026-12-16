import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/e/ey0bq1s9h.css';
import '../../css/i/iyxfzcjgq.css';
import '../../css/g/gw9hi69fs.css';
import '../../css/s/sfdemwbln.css';
import '../../css/z/zyw_44vkt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="ey0bq1s9h wm-shadow"/><path class="iyxfzcjgq"/><path class="gw9hi69fs"/><path class="sfdemwbln"/><path class="wm-deco zyw_44vkt"/></g>`,
		"fallback": "withicons-sticker:signal-high",
	});
}

export default Component;
