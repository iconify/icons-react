import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/ycj-siblo.css';
import '../../css/y/y_jfvcwtp.css';
import '../../css/l/l484bmbsu.css';
import '../../css/d/d6x6hqb3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k ycj-siblo"/><path class="wm-shadow y_jfvcwtp"/><path class="l484bmbsu wm-k"/><path class="d6x6hqb3v wm-a"/></g>`,
		"fallback": "withicons:folder-archive-engrave",
	});
}

export default Component;
