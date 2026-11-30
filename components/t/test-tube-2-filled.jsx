import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/m/mmsp_vbaj.css';
import '../../css/t/t90ynwbzu.css';
import '../../css/h/hunqt3bzn.css';
import '../../css/i/i4lt7z0ex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGsNC4WdgM" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="mmsp_vbaj"/></mask><g mask="url(#SVGsNC4WdgM)"><path class="t90ynwbzu"/></g><path class="hunqt3bzn"/><path class="i4lt7z0ex"/></g>`,
		"fallback": "kineticons:test-tube-2-filled",
	});
}

export default Component;
