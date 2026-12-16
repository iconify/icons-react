import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/w/wqa2vbcgx.css';
import '../../css/x/x6e93t72v.css';
import '../../css/y/yaj1bsb-b.css';
import '../../css/m/mce8dtbsg.css';
import '../../css/n/ndu_xthrx.css';
import '../../css/d/d9tfndqug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco wqa2vbcgx"/><path class="wm-deco x6e93t72v"/><path class="wm-k yaj1bsb-b"/><path class="mce8dtbsg wm-a"/><path class="ndu_xthrx wm-k"/><path class="d9tfndqug wm-a"/></g>`,
		"fallback": "withicons:undo-2-blueprint",
	});
}

export default Component;
