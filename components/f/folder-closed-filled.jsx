import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gczym9egt.css';
import '../../css/r/rbu63mbgy.css';
import '../../css/v/vdre5g_ef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGLSHGX3xQ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gczym9egt"/></mask><g mask="url(#SVGLSHGX3xQ)"><path class="rbu63mbgy"/><path class="vdre5g_ef"/></g></g>`,
		"fallback": "kineticons:folder-closed-filled",
	});
}

export default Component;
