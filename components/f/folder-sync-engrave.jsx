import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/la3twobxj.css';
import '../../css/y/y_jfvcwtp.css';
import '../../css/l/l484bmbsu.css';
import '../../css/p/pviwckbit.css';
import '../../css/d/dyknlebwh.css';
import '../../css/l/lt5efwb2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="la3twobxj wm-k"/><path class="wm-shadow y_jfvcwtp"/><path class="l484bmbsu wm-k"/><path class="pviwckbit wm-a"/><path class="dyknlebwh wm-a"/><path class="lt5efwb2o wm-a"/></g>`,
		"fallback": "withicons:folder-sync-engrave",
	});
}

export default Component;
