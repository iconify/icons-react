import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i7g4vk4si.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i7g4vk4si"/>`,
		"fallback": "tabler:premium-rights-filled",
	});
}

export default Component;
