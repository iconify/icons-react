import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/k/kqz4zjbnv.css';
import '../../css/l/lkzeu5b6u.css';
import '../../css/g/gp_gjr7ej.css';
import '../../css/s/su8atjbxj.css';
import '../../css/h/ha35uhb8d.css';
import '../../css/l/lmfiirbjo.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGsRHkzdXX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="kqz4zjbnv"/><path class="lkzeu5b6u"/><path class="gp_gjr7ej"/><path class="su8atjbxj"/><path class="ha35uhb8d"/><path class="lmfiirbjo"/></mask><g mask="url(#SVGsRHkzdXX)"><path class="s9nciw7qz"/><path class="n1xnc4fyw"/></g></g>`,
		"fallback": "kineticons:aperture-filled",
	});
}

export default Component;
