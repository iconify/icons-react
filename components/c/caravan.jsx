import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ct-9m0bhu.css';
import '../../css/v/vq9fs4bdm.css';
import '../../css/c/cb8wb1bfk.css';
import '../../css/o/o-4g__bjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ct-9m0bhu wm-k"/><rect class="vq9fs4bdm wm-k"/><path class="cb8wb1bfk wm-k"/><path class="o-4g__bjy wm-a"/></g>`,
		"fallback": "withicons:caravan",
	});
}

export default Component;
