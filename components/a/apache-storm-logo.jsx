import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qmvb7b42e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qmvb7b42e"/>`,
		"fallback": "kineticons:apache-storm-logo",
	});
}

export default Component;
