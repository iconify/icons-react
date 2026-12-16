import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f69fe7bil.css';
import '../../css/w/w5l8f_w9e.css';
import '../../css/s/sour3obdy.css';
import '../../css/v/vsypcbb0e.css';
import '../../css/x/xv2_rfbui.css';
import '../../css/z/z2uuf9rya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="f69fe7bil wm-k"/><path class="w5l8f_w9e wm-k"/><path class="sour3obdy wm-k"/><path class="vsypcbb0e wm-k"/><path class="wm-shine xv2_rfbui"/><path class="wm-a z2uuf9rya"/></g>`,
		"fallback": "withicons-anime:wallet-minimal",
	});
}

export default Component;
