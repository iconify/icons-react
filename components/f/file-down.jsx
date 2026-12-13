import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nl40bm3um.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nl40bm3um"/>`,
		"fallback": "meteor-icons:file-down",
	});
}

export default Component;
