import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gswcn55nx.css';
import '../../css/m/mc2zb0bvp.css';
import '../../css/s/sym80vbvc.css';
import '../../css/r/rs5c9fb9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gswcn55nx"/><g class="mc2zb0bvp"><path class="sym80vbvc"/><path class="rs5c9fb9p"/></g></g>`,
		"fallback": "struq:trend-down",
	});
}

export default Component;
