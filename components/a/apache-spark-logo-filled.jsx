import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r-46sjbok.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r-46sjbok"/>`,
		"fallback": "kineticons:apache-spark-logo-filled",
	});
}

export default Component;
