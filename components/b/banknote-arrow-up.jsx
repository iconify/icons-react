import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/svkbafq6a.css';
import '../../css/a/ak3f9-bfo.css';
import '../../css/d/dh8zkabxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="svkbafq6a"/><path class="ak3f9-bfo wm-a"/><path class="dh8zkabxn wm-s"/></g>`,
		"fallback": "withicons:banknote-arrow-up",
	});
}

export default Component;
