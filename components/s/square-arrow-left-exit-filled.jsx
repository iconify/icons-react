import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/cker04boh.css';
import '../../css/k/kwsfw1bqo.css';
import '../../css/s/s55olbcqz.css';
import '../../css/f/fsr2z7bpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG6kjcBeop" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cker04boh"/><path class="kwsfw1bqo"/></mask><g mask="url(#SVG6kjcBeop)"><path class="s55olbcqz"/></g><path class="fsr2z7bpd"/></g>`,
		"fallback": "kineticons:square-arrow-left-exit-filled",
	});
}

export default Component;
