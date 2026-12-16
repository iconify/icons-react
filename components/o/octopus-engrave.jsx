import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/unwb0bbtp.css';
import '../../css/d/dfu_5tbui.css';
import '../../css/m/mqm5_db4q.css';
import '../../css/r/rtw6a569e.css';
import '../../css/o/o6c6pob5t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="unwb0bbtp"/><path class="dfu_5tbui wm-shadow"/><path class="mqm5_db4q"/><path class="rtw6a569e wm-a"/><path class="o6c6pob5t wm-k"/></g>`,
		"fallback": "withicons:octopus-engrave",
	});
}

export default Component;
