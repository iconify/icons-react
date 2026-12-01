import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ic48ykrlc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ic48ykrlc"/>`,
		"fallback": "tabler:rating-16-plus-filled",
	});
}

export default Component;
