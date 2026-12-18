import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jkfypwlpv.css';
import '../../css/r/r6e5iwbpy.css';
import '../../css/b/be6af6u0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jkfypwlpv"/><line x1="2.75" x2="15.25" y1="21" y2="21"/><rect class="r6e5iwbpy"/><path class="be6af6u0g"/></g>`,
		"fallback": "nodo:fuel",
	});
}

export default Component;
