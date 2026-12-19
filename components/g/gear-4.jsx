import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/svit-bcbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="svit-bcbv"/>`,
		"fallback": "qingicon:gear-4",
	});
}

export default Component;
