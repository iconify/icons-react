import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/idcrfkb7q.css';
import '../../css/d/dl46zzb3p.css';
import '../../css/d/d90z0vsje.css';
import '../../css/u/uicpf6tlc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="idcrfkb7q"/><path class="dl46zzb3p"/><circle class="d90z0vsje"/><line x1="8.25" x2="15.75" y1="9.75" y2="9.75"/><path class="uicpf6tlc"/></g>`,
		"fallback": "nodo:atlas",
	});
}

export default Component;
