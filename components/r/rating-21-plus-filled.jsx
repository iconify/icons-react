import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ilm_5ibuz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ilm_5ibuz"/>`,
		"fallback": "tabler:rating-21-plus-filled",
	});
}

export default Component;
