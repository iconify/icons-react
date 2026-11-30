import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qzmwfcbww.css';
import '../../css/z/zbieg4biu.css';
import '../../css/l/lmmfbo2mt.css';
import '../../css/c/cbgw5tb5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGevmYHcUP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qzmwfcbww"/></mask><g mask="url(#SVGevmYHcUP)"><path class="zbieg4biu"/><path class="lmmfbo2mt"/></g><path class="cbgw5tb5b"/></g>`,
		"fallback": "kineticons:lock-keyhole-open-filled",
	});
}

export default Component;
