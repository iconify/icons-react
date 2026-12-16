import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iayzt3b-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iayzt3b-m"/>`,
		"fallback": "withicons:folder-sync-gloss",
	});
}

export default Component;
