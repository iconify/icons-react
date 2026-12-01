import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jlq-2sskg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jlq-2sskg"/>`,
		"fallback": "tabler:notes-filled",
	});
}

export default Component;
