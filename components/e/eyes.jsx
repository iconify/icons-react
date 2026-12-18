import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x_3l3pbhh.css';
import '../../css/f/fz_kb7b0z.css';
import '../../css/h/h4wv30brt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x_3l3pbhh"/><circle class="fz_kb7b0z"/><circle class="h4wv30brt"/></g>`,
		"fallback": "nodo:eyes",
	});
}

export default Component;
