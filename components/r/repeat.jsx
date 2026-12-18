import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ogs7pblpc.css';
import '../../css/p/pw-kt6v8d.css';
import '../../css/m/m425lfb8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ogs7pblpc"/><path class="pw-kt6v8d"/><path class="m425lfb8q"/></g>`,
		"fallback": "nodo:repeat",
	});
}

export default Component;
