import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/fa4ooobca.css';
import '../../css/f/f-qhmlbsc.css';
import '../../css/q/qdeqmxbxj.css';
import '../../css/j/jwdtrs73e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoHaPSR6T" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="fa4ooobca"/><path class="f-qhmlbsc"/></mask><g mask="url(#SVGoHaPSR6T)"><path class="qdeqmxbxj"/><path class="jwdtrs73e"/></g></g>`,
		"fallback": "kineticons:flashlight-filled",
	});
}

export default Component;
