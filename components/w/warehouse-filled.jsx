import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/cny7ao7lk.css';
import '../../css/q/qpkqk4ygb.css';
import '../../css/c/cfj4a1b6z.css';
import '../../css/d/dc62083vp.css';
import '../../css/x/xhudusbgy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGKsgXJd6i" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cny7ao7lk"/><path class="qpkqk4ygb"/><path class="cfj4a1b6z"/></mask><g mask="url(#SVGKsgXJd6i)"><path class="dc62083vp"/><path class="xhudusbgy"/></g></g>`,
		"fallback": "kineticons:warehouse-filled",
	});
}

export default Component;
