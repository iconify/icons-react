import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pzhuvqbsg.css';
import '../../css/l/lvqy_tirn.css';
import '../../css/u/ud3t81vzy.css';
import '../../css/d/djvn2lbsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGyRk6reWB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pzhuvqbsg"/><path class="lvqy_tirn"/></mask><g mask="url(#SVGyRk6reWB)"><path class="ud3t81vzy"/><path class="djvn2lbsp"/></g></g>`,
		"fallback": "kineticons:octagon-alert-filled",
	});
}

export default Component;
