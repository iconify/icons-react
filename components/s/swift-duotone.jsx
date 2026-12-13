import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fijm3jy2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fijm3jy2w primary"/>`,
		"fallback": "iconaut:swift-duotone",
	});
}

export default Component;
