import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/movvj-b5g.css';
import '../../css/o/olu7tlc8u.css';
import '../../css/k/k8yiw1k1t.css';
import '../../css/j/jwr4c-b-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="movvj-b5g"/><path class="olu7tlc8u"/><path class="k8yiw1k1t"/><path class="jwr4c-b-c"/></g>`,
		"fallback": "kubai-line:swatch-book",
	});
}

export default Component;
