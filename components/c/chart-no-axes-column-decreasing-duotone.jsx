import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kmwlpv2lw.css';
import '../../css/c/c38mr9b_i.css';
import '../../css/w/wug__ybxj.css';
import '../../css/j/jlzugdsit.css';
import '../../css/n/nyr8osnsm.css';
import '../../css/v/vtk-4lbic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kmwlpv2lw"/><path class="c38mr9b_i"/><path class="wug__ybxj"/><path class="jlzugdsit"/><path class="nyr8osnsm"/><path class="vtk-4lbic"/></g>`,
		"fallback": "kineticons:chart-no-axes-column-decreasing-duotone",
	});
}

export default Component;
