import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/e/exdcbjbkw.css';
import '../../css/l/lp347wuvs.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGej52Ob5t" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/><path class="exdcbjbkw"/><path class="lp347wuvs"/></mask><g mask="url(#SVGej52Ob5t)"><path class="ka0oydbdt"/><path class="oge_lhbou"/></g></g>`,
		"fallback": "kineticons:file-json-filled",
	});
}

export default Component;
