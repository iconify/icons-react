import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/s/smexqobsy.css';
import '../../css/p/pglkwme2a.css';
import '../../css/d/dq31nxbko.css';
import '../../css/i/ie1i99bwi.css';
import '../../css/j/jvo6nabch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="smexqobsy"/><path class="pglkwme2a"/><path class="dq31nxbko"/></g><path class="ie1i99bwi"/><path class="jvo6nabch"/></g>`,
		"fallback": "kineticons:file-badge-filled",
	});
}

export default Component;
