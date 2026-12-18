import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b6pz7giey.css';
import '../../css/s/sf_wg5b9a.css';
import '../../css/f/f8b5r6bmf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b6pz7giey"/><rect class="sf_wg5b9a"/><line x1="6.5" x2="17.5" y1="9.5" y2="9.5"/><path class="f8b5r6bmf"/></g>`,
		"fallback": "nodo:milk",
	});
}

export default Component;
