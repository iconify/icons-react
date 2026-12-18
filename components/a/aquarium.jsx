import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fdua0_4gu.css';
import '../../css/h/hby42rbhn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="fdua0_4gu"/><path class="hby42rbhn"/><line x1="5" x2="19" y1="21" y2="21"/></g>`,
		"fallback": "nodo:aquarium",
	});
}

export default Component;
