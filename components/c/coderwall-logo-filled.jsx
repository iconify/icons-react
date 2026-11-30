import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pq2gvqz0p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pq2gvqz0p"/>`,
		"fallback": "kineticons:coderwall-logo-filled",
	});
}

export default Component;
