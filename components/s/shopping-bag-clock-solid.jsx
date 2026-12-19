import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xwbu7abpu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xwbu7abpu"/>`,
		"fallback": "iconaut:shopping-bag-clock-solid",
	});
}

export default Component;
