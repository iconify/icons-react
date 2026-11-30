import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/x/xivj1d-wg.css';
import '../../css/b/bxsrh527d.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGy2RcucMf" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/><path class="xivj1d-wg"/><path class="bxsrh527d"/></mask><g mask="url(#SVGy2RcucMf)"><path class="ka0oydbdt"/><path class="oge_lhbou"/></g></g>`,
		"fallback": "kineticons:file-user-filled",
	});
}

export default Component;
