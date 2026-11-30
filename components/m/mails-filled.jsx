import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/nc0y7n7fe.css';
import '../../css/n/ntl-u3b3i.css';
import '../../css/m/mdjo0mb2t.css';
import '../../css/f/f0ibao7yj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGewO1Pbsv" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="nc0y7n7fe"/></mask><g mask="url(#SVGewO1Pbsv)"><path class="ntl-u3b3i"/><path class="mdjo0mb2t"/></g><path class="f0ibao7yj"/></g>`,
		"fallback": "kineticons:mails-filled",
	});
}

export default Component;
