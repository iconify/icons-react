import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/pfvspld6w.css';
import '../../css/y/ysd-7sq7r.css';
import '../../css/o/ocdsyibpg.css';
import '../../css/j/j_apmwb1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="pfvspld6w wm-k"/><path class="wm-shadow ysd-7sq7r"/><path class="ocdsyibpg wm-k"/><path class="j_apmwb1h wm-a"/></g>`,
		"fallback": "withicons:air-vent-engrave",
	});
}

export default Component;
