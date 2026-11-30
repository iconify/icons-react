import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vow1pj53s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vow1pj53s"/>`,
		"fallback": "kineticons:couchbase-logo",
	});
}

export default Component;
