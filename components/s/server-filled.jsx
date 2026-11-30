import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/o7r4qyb4d.css';
import '../../css/w/w0gdsqaxe.css';
import '../../css/m/mx7slin5g.css';
import '../../css/s/s_75_kkpj.css';
import '../../css/m/mg149ac8a.css';
import '../../css/a/asi6h5wiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGvcjuNdqW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="o7r4qyb4d"/><path class="w0gdsqaxe"/></mask><g mask="url(#SVGvcjuNdqW)"><path class="mx7slin5g"/><path class="s_75_kkpj"/><path class="mg149ac8a"/><path class="asi6h5wiw"/></g></g>`,
		"fallback": "kineticons:server-filled",
	});
}

export default Component;
