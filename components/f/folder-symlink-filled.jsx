import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w9rdduotw.css';
import '../../css/c/ceb7t5bbv.css';
import '../../css/u/utu_o_b1a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGjiHVudoF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w9rdduotw"/></mask><g mask="url(#SVGjiHVudoF)"><path class="ceb7t5bbv"/></g><path class="utu_o_b1a"/></g>`,
		"fallback": "kineticons:folder-symlink-filled",
	});
}

export default Component;
