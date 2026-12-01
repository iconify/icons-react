import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/apx11acmk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="apx11acmk"/>`,
		"fallback": "tabler:rating-12-plus-filled",
	});
}

export default Component;
