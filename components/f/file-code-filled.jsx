import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/x/xl_lajpal.css';
import '../../css/y/yzaswwgmb.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVG14ElHcbH" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/><path class="xl_lajpal"/><path class="yzaswwgmb"/></mask><g mask="url(#SVG14ElHcbH)"><path class="ka0oydbdt"/><path class="oge_lhbou"/></g></g>`,
		"fallback": "kineticons:file-code-filled",
	});
}

export default Component;
