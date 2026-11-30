import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/txue3h1xm.css';
import '../../css/m/m-l99vb4a.css';
import '../../css/y/yuf9zwh7j.css';
import '../../css/c/cgb9s1byn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGBEyZIe1p" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="txue3h1xm"/></mask><g mask="url(#SVGBEyZIe1p)"><path class="m-l99vb4a"/></g><path class="yuf9zwh7j"/><path class="cgb9s1byn"/></g>`,
		"fallback": "kineticons:milk-filled",
	});
}

export default Component;
