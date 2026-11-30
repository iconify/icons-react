import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/y8m2fyrdd.css';
import '../../css/e/ecxxo23sq.css';
import '../../css/x/xr8ggmbcz.css';
import '../../css/r/r6fw4mb5o.css';
import '../../css/y/yp0a-6gjx.css';
import '../../css/a/au-x9obzo.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGCZkTkd2q" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y8m2fyrdd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ecxxo23sq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xr8ggmbcz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r6fw4mb5o"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yp0a-6gjx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="au-x9obzo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxs-rfblv"/></g></mask><rect mask="url(#SVGCZkTkd2q)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:wifi-off-filled",
	});
}

export default Component;
