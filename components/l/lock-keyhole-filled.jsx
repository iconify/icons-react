import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qzmwfcbww.css';
import '../../css/z/zbieg4biu.css';
import '../../css/l/lmmfbo2mt.css';
import '../../css/e/e5eb2xs2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGevmYHcUP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qzmwfcbww"/></mask><g mask="url(#SVGevmYHcUP)"><path class="zbieg4biu"/><path class="lmmfbo2mt"/></g><path class="e5eb2xs2z"/></g>`,
		"fallback": "kineticons:lock-keyhole-filled",
	});
}

export default Component;
