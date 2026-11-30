import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/ns9xq5ies.css';
import '../../css/u/uby6-4oei.css';
import '../../css/d/d781l00kj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGNAtjHcHP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ns9xq5ies"/></mask><g mask="url(#SVGNAtjHcHP)"><path class="uby6-4oei"/><path class="d781l00kj"/></g></g>`,
		"fallback": "kineticons:thumbs-down-filled",
	});
}

export default Component;
