import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/igbu0_glu.css';
import '../../css/u/ungw48i5h.css';
import '../../css/i/i7f0c9eyb.css';
import '../../css/b/bgpihdcen.css';
import '../../css/y/yu9il7bdq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="igbu0_glu"/><path class="ungw48i5h"/><circle class="i7f0c9eyb"/><circle class="bgpihdcen"/><circle class="yu9il7bdq"/></g>`,
		"fallback": "nodo:skunk",
	});
}

export default Component;
