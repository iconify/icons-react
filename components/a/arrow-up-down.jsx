import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/y/ytjveyklo.css';
import '../../css/u/u3ca9l8_x.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h9qe0ib-l"/><path class="ytjveyklo"/><path class="u3ca9l8_x"/></g>`,
		"fallback": "kubai-duotone:arrow-up-down",
	});
}

export default Component;
