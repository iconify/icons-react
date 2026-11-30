import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/ajdut0btd.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGWbclHJfM" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ajdut0btd"/></mask><g mask="url(#SVGWbclHJfM)"><path class="vognxi5hq"/><path class="ik_uxnbab"/></g><path class="d-86gqbxp"/></g>`,
		"fallback": "kineticons:search-check-filled",
	});
}

export default Component;
