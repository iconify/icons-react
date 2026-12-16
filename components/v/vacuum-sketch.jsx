import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/kdtifgbaq.css';
import '../../css/x/xiopowbui.css';
import '../../css/z/zg83s_bku.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="kdtifgbaq wm-k"/><path class="wm-k xiopowbui"/><path class="wm-a zg83s_bku"/></g>`,
		"fallback": "withicons:vacuum-sketch",
	});
}

export default Component;
