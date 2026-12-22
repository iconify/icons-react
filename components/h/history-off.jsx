import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ew-d0sb5w.css';
import '../../css/r/ro3vecckz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ew-d0sb5w"/><path class="ro3vecckz"/></g>`,
		"fallback": "tabler:history-off",
	});
}

export default Component;
