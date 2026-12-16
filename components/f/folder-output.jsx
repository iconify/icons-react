import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n6_lqrb-h.css';
import '../../css/a/affsrbcja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n6_lqrb-h"/><path class="affsrbcja wm-a"/></g>`,
		"fallback": "withicons:folder-output",
	});
}

export default Component;
