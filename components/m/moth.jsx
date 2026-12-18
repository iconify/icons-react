import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i1dm0rb3d.css';
import '../../css/f/fv956p-1m.css';
import '../../css/a/al14g-45j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i1dm0rb3d"/><circle class="fv956p-1m"/><circle class="al14g-45j"/></g>`,
		"fallback": "nodo:moth",
	});
}

export default Component;
