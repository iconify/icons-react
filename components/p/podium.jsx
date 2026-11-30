import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mzcah3b7f.css';
import '../../css/m/m5leh5bjt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mzcah3b7f"/><path class="m5leh5bjt"/></g>`,
		"fallback": "kubai-line:podium",
	});
}

export default Component;
