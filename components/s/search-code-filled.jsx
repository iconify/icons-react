import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pwpq69bew.css';
import '../../css/p/pbp0z8bkq.css';
import '../../css/v/vognxi5hq.css';
import '../../css/i/ik_uxnbab.css';
import '../../css/d/d-86gqbxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGqQfjieXo" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pwpq69bew"/><path class="pbp0z8bkq"/></mask><g mask="url(#SVGqQfjieXo)"><path class="vognxi5hq"/><path class="ik_uxnbab"/></g><path class="d-86gqbxp"/></g>`,
		"fallback": "kineticons:search-code-filled",
	});
}

export default Component;
