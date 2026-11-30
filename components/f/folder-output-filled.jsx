import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/v93o9acdo.css';
import '../../css/i/i4p-aubws.css';
import '../../css/q/q946r9b1i.css';
import '../../css/i/igx4x0blx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGA9ysJb2E" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="v93o9acdo"/><path class="i4p-aubws"/></mask><g mask="url(#SVGA9ysJb2E)"><path class="q946r9b1i"/></g><path class="igx4x0blx"/></g>`,
		"fallback": "kineticons:folder-output-filled",
	});
}

export default Component;
