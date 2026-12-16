import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n8kqnydom.css';
import '../../css/a/affsrbcja.css';
import '../../css/n/n6_lqrb-h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n8kqnydom"/><path class="affsrbcja wm-a"/><path class="n6_lqrb-h"/></g>`,
		"fallback": "withicons:folder-output-duo",
	});
}

export default Component;
