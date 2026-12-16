import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/z4br8xb0f.css';
import '../../css/h/hmfd8x-gm.css';
import '../../css/w/wslge3bhe.css';
import '../../css/m/mvt8f8l_a.css';
import '../../css/d/dolhhmbhh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k z4br8xb0f"/><path class="hmfd8x-gm wm-a"/><path class="wm-shadow wslge3bhe"/><path class="mvt8f8l_a wm-k"/><path class="dolhhmbhh wm-a"/></g>`,
		"fallback": "withicons:whistle-engrave",
	});
}

export default Component;
