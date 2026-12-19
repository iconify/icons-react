import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uny7bjb1m.css';
import '../../css/g/gskxdgb5q.css';
import '../../css/d/dswhn77qm.css';
import '../../css/t/tf00r_22x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uny7bjb1m"/><path class="gskxdgb5q"/><path class="dswhn77qm"/><path class="tf00r_22x"/></g>`,
		"fallback": "fmicon:music-playlist-bulk",
	});
}

export default Component;
