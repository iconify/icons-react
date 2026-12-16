import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mdr0wco5b.css';
import '../../css/p/ptjgtotsi.css';
import '../../css/y/ylqmgynvb.css';
import '../../css/o/oynqodxrd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mdr0wco5b"/><path class="ptjgtotsi wm-a"/><circle class="ylqmgynvb"/><path class="oynqodxrd wm-a"/></g>`,
		"fallback": "withicons:bird",
	});
}

export default Component;
