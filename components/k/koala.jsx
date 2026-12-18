import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i0mdj0lrg.css';
import '../../css/p/p1g75vb7i.css';
import '../../css/p/p58jc71wr.css';
import '../../css/i/i7f0c9eyb.css';
import '../../css/b/bgpihdcen.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="i0mdj0lrg"/><path class="p1g75vb7i"/><rect class="p58jc71wr"/><circle class="i7f0c9eyb"/><circle class="bgpihdcen"/></g>`,
		"fallback": "nodo:koala",
	});
}

export default Component;
