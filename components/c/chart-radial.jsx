import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l20m4hbyj.css';
import '../../css/k/kumcypbaw.css';
import '../../css/c/c8fgk5bsk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l20m4hbyj"/><path class="kumcypbaw"/><path class="c8fgk5bsk"/></g>`,
		"fallback": "nodo:chart-radial",
	});
}

export default Component;
