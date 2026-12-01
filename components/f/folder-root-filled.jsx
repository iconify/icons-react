import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iuw2abcsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iuw2abcsp"/>`,
		"fallback": "tabler:folder-root-filled",
	});
}

export default Component;
