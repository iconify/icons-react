import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/oe_1eftcf.css';
import '../../css/v/vvqpvobix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="oe_1eftcf wm-k"/><path class="vvqpvobix wm-a"/></g>`,
		"fallback": "withicons-bauhaus:layout-panel-left",
	});
}

export default Component;
