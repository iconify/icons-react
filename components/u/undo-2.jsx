import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/e/ebarmmagq.css';
import '../../css/n/nohg56biy.css';
import '../../css/m/mqvfrqbeu.css';
import '../../css/s/sowbfvd4e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGKO5yScqQ" x1="10.25" x2="14.25" y1="7.02" y2="18" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="ebarmmagq wm-k"/><path class="nohg56biy wm-deco"/><path fill="url(#SVGKO5yScqQ)" class="mqvfrqbeu wm-k"/><path class="sowbfvd4e wm-shadow"/></g>`,
		"fallback": "withicons-valentine:undo-2",
	});
}

export default Component;
