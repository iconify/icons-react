import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/s/slrjeub7o.css';
import '../../css/i/iv5499baw.css';
import '../../css/v/v5jdyxbhx.css';
import '../../css/d/d9068bb3u.css';
import '../../css/x/xhl_hbctp.css';
import '../../css/q/q7owavo8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="slrjeub7o wm-deco"/><path class="iv5499baw wm-deco"/><path class="v5jdyxbhx wm-deco"/><path class="d9068bb3u wm-k"/><path class="wm-a xhl_hbctp"/><path class="q7owavo8u wm-a"/></g>`,
		"fallback": "withicons:chart-waterfall-blueprint",
	});
}

export default Component;
