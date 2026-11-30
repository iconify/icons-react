import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wicgzlb3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wicgzlb3l"/>`,
		"fallback": "kineticons:storybook-logo-filled",
	});
}

export default Component;
