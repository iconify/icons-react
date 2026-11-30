import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f-lr-sbln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f-lr-sbln"/>`,
		"fallback": "kineticons:yolo-logo",
	});
}

export default Component;
