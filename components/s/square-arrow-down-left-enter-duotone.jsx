import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xx14ddcou.css';
import '../../css/w/wuiuqcb-u.css';
import '../../css/v/vdtn3ubxv.css';
import '../../css/v/v75cyxw8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xx14ddcou"/><path class="wuiuqcb-u"/><path class="vdtn3ubxv"/><path class="v75cyxw8w"/></g>`,
		"fallback": "kineticons:square-arrow-down-left-enter-duotone",
	});
}

export default Component;
