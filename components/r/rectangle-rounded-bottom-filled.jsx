import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q2jy1dszy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q2jy1dszy"/>`,
		"fallback": "tabler:rectangle-rounded-bottom-filled",
	});
}

export default Component;
