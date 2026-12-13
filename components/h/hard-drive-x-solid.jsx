import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ki_2b6dfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ki_2b6dfj"/>`,
		"fallback": "iconaut:hard-drive-x-solid",
	});
}

export default Component;
