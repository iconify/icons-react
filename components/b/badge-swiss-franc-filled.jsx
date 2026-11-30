import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qh1tn7b5v.css';
import '../../css/v/v4kob_bdu.css';
import '../../css/j/j15goib-k.css';
import '../../css/a/a6154nbnf.css';
import '../../css/n/n8j4qgbdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG9i3K5dKK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qh1tn7b5v"/><path class="v4kob_bdu"/><path class="j15goib-k"/></mask><g mask="url(#SVG9i3K5dKK)"><path class="a6154nbnf"/><path class="n8j4qgbdl"/></g></g>`,
		"fallback": "kineticons:badge-swiss-franc-filled",
	});
}

export default Component;
