import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/rw3qo-b3h.css';
import '../../css/n/n6fd3m1eb.css';
import '../../css/g/gcauri6me.css';
import '../../css/r/rh2-kvpyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="rw3qo-b3h"/><path class="n6fd3m1eb wm-k"/><path class="gcauri6me wm-k"/><path class="rh2-kvpyq wm-a"/></g>`,
		"fallback": "withicons:volcano-sketch",
	});
}

export default Component;
