import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/dmvc1yldm.css';
import '../../css/m/moexyz0iv.css';
import '../../css/e/efd86acnu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="dmvc1yldm wm-k"/><path class="moexyz0iv wm-s"/><path class="efd86acnu wm-s"/></g>`,
		"fallback": "withicons-bauhaus:user-key",
	});
}

export default Component;
