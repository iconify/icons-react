import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aq_nksbjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aq_nksbjj"/>`,
		"fallback": "kineticons:storyblok-logo",
	});
}

export default Component;
