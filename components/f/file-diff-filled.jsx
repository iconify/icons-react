import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/i9shobb7y.css';
import '../../css/u/u0nj0mb2n.css';
import '../../css/b/b3dm0bqhm.css';
import '../../css/k/ka0oydbdt.css';
import '../../css/o/oge_lhbou.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG39M4DeQx" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i9shobb7y"/><path class="u0nj0mb2n"/><path class="b3dm0bqhm"/></mask><g mask="url(#SVG39M4DeQx)"><path class="ka0oydbdt"/><path class="oge_lhbou"/></g></g>`,
		"fallback": "kineticons:file-diff-filled",
	});
}

export default Component;
