import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/u0nj0mb2n.css';
import '../../css/a/aj-385e2w.css';
import '../../css/d/dmvc9olpz.css';
import '../../css/a/ael5gubah.css';
import '../../css/t/t2ap_tbwa.css';
import '../../css/l/l88jzu0nn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGk40Twdie" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="u0nj0mb2n"/><path class="aj-385e2w"/></mask><g mask="url(#SVGk40Twdie)"><path class="dmvc9olpz"/></g><path class="ael5gubah"/><path class="t2ap_tbwa"/><path class="l88jzu0nn"/></g>`,
		"fallback": "kineticons:book-up-2-filled",
	});
}

export default Component;
