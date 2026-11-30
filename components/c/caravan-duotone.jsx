import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c8n17pbai.css';
import '../../css/x/xho_-tbqa.css';
import '../../css/u/utlx19kee.css';
import '../../css/j/jawic4rfj.css';
import '../../css/f/fhb2uv54b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c8n17pbai"/><path class="xho_-tbqa"/><path class="utlx19kee"/><path class="jawic4rfj"/><path class="fhb2uv54b"/><path class="xho_-tbqa"/></g>`,
		"fallback": "kineticons:caravan-duotone",
	});
}

export default Component;
