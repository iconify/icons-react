import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hrq-ug6mq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hrq-ug6mq"/>`,
		"fallback": "kineticons:i3-logo",
	});
}

export default Component;
