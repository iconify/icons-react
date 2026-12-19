import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x35mcobse.css';
import '../../css/y/yx0zt_n4b.css';
import '../../css/r/rtfz8wbyz.css';
import '../../css/n/no5cetb9x.css';
import '../../css/i/it69fqbnp.css';
import '../../css/x/xbc472b4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x35mcobse"/><path class="yx0zt_n4b"/><path class="rtfz8wbyz"/><path class="no5cetb9x"/><path class="it69fqbnp"/><path class="xbc472b4b"/></g>`,
		"fallback": "fmicon:coffee-outline",
	});
}

export default Component;
