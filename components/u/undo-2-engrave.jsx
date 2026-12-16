import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qdzyk3vjf.css';
import '../../css/h/h1-te9bba.css';
import '../../css/w/wearzwbng.css';
import '../../css/c/clgc6ubkd.css';
import '../../css/d/dm7a_cc_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="qdzyk3vjf wm-k"/><path class="h1-te9bba wm-a"/><path class="wearzwbng wm-shadow"/><path class="clgc6ubkd wm-k"/><path class="dm7a_cc_g wm-a"/></g>`,
		"fallback": "withicons:undo-2-engrave",
	});
}

export default Component;
