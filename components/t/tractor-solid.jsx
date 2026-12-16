import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bomtsbmpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bomtsbmpt wm-k"/>`,
		"fallback": "withicons:tractor-solid",
	});
}

export default Component;
