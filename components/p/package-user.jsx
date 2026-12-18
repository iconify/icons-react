import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vrp8qrbvx.css';
import '../../css/e/etv4ftvjh.css';
import '../../css/b/bz2zbef2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vrp8qrbvx"/><path class="etv4ftvjh"/><line x1="8" x2="16" y1="5.25" y2="9.75"/><path class="bz2zbef2f"/></g>`,
		"fallback": "nodo:package-user",
	});
}

export default Component;
