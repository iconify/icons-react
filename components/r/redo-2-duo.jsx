import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/phupejbje.css';
import '../../css/o/oqv7ebbvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="phupejbje"/><path class="oqv7ebbvz wm-a"/></g>`,
		"fallback": "withicons:redo-2-duo",
	});
}

export default Component;
