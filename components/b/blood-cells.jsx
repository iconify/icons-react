import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vucp4sbbs.css';
import '../../css/x/xdsp00vit.css';
import '../../css/r/rafbijvwj.css';
import '../../css/s/so_-2op3m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="vucp4sbbs"/><circle class="xdsp00vit"/><path class="rafbijvwj"/><path class="so_-2op3m"/></g>`,
		"fallback": "nodo:blood-cells",
	});
}

export default Component;
