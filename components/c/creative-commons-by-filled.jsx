import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i0aw7j8my.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i0aw7j8my"/>`,
		"fallback": "tabler:creative-commons-by-filled",
	});
}

export default Component;
