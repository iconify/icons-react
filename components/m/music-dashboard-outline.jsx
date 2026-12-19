import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/y/y2s726bsn.css';
import '../../css/g/gx_yb_bmx.css';
import '../../css/y/yaz_b5vav.css';
import '../../css/z/zggtz8foe.css';
import '../../css/s/sagtvtbyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="y2s726bsn"/><path class="gx_yb_bmx"/><path class="yaz_b5vav"/><path class="zggtz8foe"/><path class="sagtvtbyj"/></g>`,
		"fallback": "fmicon:music-dashboard-outline",
	});
}

export default Component;
