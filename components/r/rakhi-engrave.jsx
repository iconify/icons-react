import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/gj8it0fes.css';
import '../../css/c/cl_cy06fy.css';
import '../../css/a/auvrotblp.css';
import '../../css/t/tngys8bkw.css';
import '../../css/h/h7cuw7b-e.css';
import '../../css/e/etzsf63ku.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="gj8it0fes wm-k"/><path class="cl_cy06fy wm-shadow"/><path class="auvrotblp wm-k"/><path class="tngys8bkw wm-k"/><path class="h7cuw7b-e wm-k"/><path class="etzsf63ku wm-s"/></g>`,
		"fallback": "withicons:rakhi-engrave",
	});
}

export default Component;
