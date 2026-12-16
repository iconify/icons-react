import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/o16y14e_h.css';
import '../../css/k/k7zh_va4l.css';
import '../../css/p/pg5vvk0_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="o16y14e_h"/><path class="k7zh_va4l"/><path class="pg5vvk0_f"/></g>`,
		"fallback": "withicons-bauhaus:mic-2",
	});
}

export default Component;
