import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y8m2fyrdd.css';
import '../../css/e/ecxxo23sq.css';
import '../../css/x/xr8ggmbcz.css';
import '../../css/r/r6fw4mb5o.css';
import '../../css/y/yp0a-6gjx.css';
import '../../css/a/au-x9obzo.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y8m2fyrdd"/><path class="ecxxo23sq"/><path class="xr8ggmbcz"/><path class="r6fw4mb5o"/><path class="yp0a-6gjx"/><path class="au-x9obzo"/><path class="sxs-rfblv"/></g>`,
		"fallback": "kineticons:wifi-off",
	});
}

export default Component;
