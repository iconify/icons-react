import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/f/fqco056wn.css';
import '../../css/p/p5codrakh.css';
import '../../css/h/hll6_jbah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="fqco056wn wm-shadow"/><path class="p5codrakh wm-shadow"/><path class="hll6_jbah"/></g>`,
		"fallback": "withicons-brutal:radio-tower",
	});
}

export default Component;
