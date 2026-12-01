import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/peirh2ohd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="peirh2ohd"/>`,
		"fallback": "tabler:ruler-3-filled",
	});
}

export default Component;
