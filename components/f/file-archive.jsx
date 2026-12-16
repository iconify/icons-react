import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/pvot_xbmz.css';
import '../../css/g/gmenxachv.css';
import '../../css/d/dq0h55byt.css';
import '../../css/m/mwmumxblx.css';
import '../../css/p/p-gx92biy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="pvot_xbmz wm-shadow"/><path class="gmenxachv wm-shadow"/><path class="dq0h55byt"/><path class="mwmumxblx"/><path class="p-gx92biy"/></g>`,
		"fallback": "withicons-brutal:file-archive",
	});
}

export default Component;
