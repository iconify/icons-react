import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ud5w666tm.css';
import '../../css/y/y_0wxub0g.css';
import '../../css/f/f65akxb1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ud5w666tm"/><circle class="y_0wxub0g"/><path class="f65akxb1g"/></g>`,
		"fallback": "nodo:fabric",
	});
}

export default Component;
