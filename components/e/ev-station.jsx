import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jkfypwlpv.css';
import '../../css/z/z1mz06cab.css';
import '../../css/j/jfs6e6bcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jkfypwlpv"/><line x1="2.75" x2="15.25" y1="21" y2="21"/><path class="z1mz06cab"/><rect class="jfs6e6bcb"/></g>`,
		"fallback": "nodo:ev-station",
	});
}

export default Component;
