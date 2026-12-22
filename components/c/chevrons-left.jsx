import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fuq1gbc4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fuq1gbc4b"/>`,
		"fallback": "struq:chevrons-left",
	});
}

export default Component;
