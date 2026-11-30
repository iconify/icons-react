import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/y/yzng6lbgh.css';
import '../../css/o/oqi7jt1jg.css';
import '../../css/s/s9nciw7qz.css';
import '../../css/n/n1xnc4fyw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGAV1dEcyV" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="yzng6lbgh"/><path class="oqi7jt1jg"/></mask><g mask="url(#SVGAV1dEcyV)"><path class="s9nciw7qz"/><path class="n1xnc4fyw"/></g></g>`,
		"fallback": "kineticons:circle-dollar-filled",
	});
}

export default Component;
