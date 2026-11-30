import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/hnn5-x-mb.css';
import '../../css/b/bpsnebb2y.css';
import '../../css/u/uh6nk5egd.css';
import '../../css/i/ik1d8jipp.css';
import '../../css/y/y_0803bnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGXKXIOD2u" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hnn5-x-mb"/><path class="bpsnebb2y"/><path class="uh6nk5egd"/></mask><g mask="url(#SVGXKXIOD2u)"><path class="ik1d8jipp"/><path class="y_0803bnr"/></g></g>`,
		"fallback": "kineticons:message-circle-text-filled",
	});
}

export default Component;
