import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kazw7cbgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kazw7cbgo"/>`,
		"fallback": "qingicon:circle-image-2-ai",
	});
}

export default Component;
