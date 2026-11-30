import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/i/in6frnj0y.css';
import '../../css/u/ul95ky88d.css';
import '../../css/g/g-kmxqb-l.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGj6rgHaha" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="in6frnj0y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ul95ky88d"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g-kmxqb-l"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n73pbuwgr"/></g></mask><rect mask="url(#SVGj6rgHaha)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:map-pin-search-filled",
	});
}

export default Component;
