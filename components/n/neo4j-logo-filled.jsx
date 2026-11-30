import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/akq7hdcwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="akq7hdcwq"/>`,
		"fallback": "kineticons:neo4j-logo-filled",
	});
}

export default Component;
