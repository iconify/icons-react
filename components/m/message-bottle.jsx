import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rx1-bcb3a.css';
import '../../css/i/igba8ib0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rx1-bcb3a"/><path class="igba8ib0f"/></g>`,
		"fallback": "nodo:message-bottle",
	});
}

export default Component;
