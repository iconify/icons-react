import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/sqaj3wbtr.css';
import '../../css/t/tnjv_5b4d.css';
import '../../css/i/igoaicbgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="sqaj3wbtr"/><path class="tnjv_5b4d"/><path class="igoaicbgm"/></g>`,
		"fallback": "withicons-bauhaus:undo-2",
	});
}

export default Component;
