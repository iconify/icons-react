import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/hn39bcbut.css';
import '../../css/s/sxr9jlbyk.css';
import '../../css/o/ol65xoiaa.css';
import '../../css/p/pbku1cbmf.css';
import '../../css/s/sw04oac7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGi6ntsV2E" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hn39bcbut"/></mask><g mask="url(#SVGi6ntsV2E)"><path class="sxr9jlbyk"/><path class="ol65xoiaa"/><path class="pbku1cbmf"/></g><path class="sw04oac7x"/></g>`,
		"fallback": "kineticons:pill-bottle-filled",
	});
}

export default Component;
