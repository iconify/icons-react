import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/r/ru-vmyirg.css';
import '../../css/z/zurxvzbpd.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVG9uBYS1xF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/><path class="ru-vmyirg"/><path class="zurxvzbpd"/></mask><g mask="url(#SVG9uBYS1xF)"><path class="ka0oydbdt"/><path class="oge_lhbou"/></g></g>`,
		"fallback": "kineticons:file-up-filled",
	});
}

export default Component;
