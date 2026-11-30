import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e6y6clyto.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e6y6clyto"/>`,
		"fallback": "kineticons:asciidoctor-logo-filled",
	});
}

export default Component;
