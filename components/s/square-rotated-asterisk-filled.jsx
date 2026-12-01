import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yta9ht71z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yta9ht71z"/>`,
		"fallback": "tabler:square-rotated-asterisk-filled",
	});
}

export default Component;
