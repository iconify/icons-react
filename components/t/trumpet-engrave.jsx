import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/oipxxof_v.css';
import '../../css/j/jjay-ybkw.css';
import '../../css/r/r_x42rbjv.css';
import '../../css/i/ijejc5g-y.css';
import '../../css/w/wbkrq8luj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="oipxxof_v wm-k"/><path class="jjay-ybkw wm-a"/><path class="r_x42rbjv wm-shadow"/><path class="ijejc5g-y wm-k"/><path class="wbkrq8luj wm-a"/></g>`,
		"fallback": "withicons:trumpet-engrave",
	});
}

export default Component;
