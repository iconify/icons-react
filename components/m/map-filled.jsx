import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uabl9_rmm.css';
import '../../css/u/u8jz3xbbl.css';
import '../../css/d/d8b3by0sp.css';
import '../../css/s/sj0nnfbpc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGSdmGYCuz" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uabl9_rmm"/><path class="u8jz3xbbl"/></mask><g mask="url(#SVGSdmGYCuz)"><path class="d8b3by0sp"/><path class="sj0nnfbpc"/></g></g>`,
		"fallback": "kineticons:map-filled",
	});
}

export default Component;
