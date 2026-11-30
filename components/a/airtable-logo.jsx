import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zi45n45ws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zi45n45ws"/>`,
		"fallback": "kineticons:airtable-logo",
	});
}

export default Component;
