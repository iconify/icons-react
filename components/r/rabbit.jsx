import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/np7er2d7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="np7er2d7v"/>`,
		"fallback": "vadivam:rabbit",
	});
}

export default Component;
