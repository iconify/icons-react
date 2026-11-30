import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qw9th2zmc.css';
import '../../css/l/lt_7okzxo.css';
import '../../css/k/kg7g8dkpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGwm41ye4e" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qw9th2zmc"/></mask><g mask="url(#SVGwm41ye4e)"><path class="lt_7okzxo"/><path class="kg7g8dkpg"/></g></g>`,
		"fallback": "kineticons:torus-filled",
	});
}

export default Component;
