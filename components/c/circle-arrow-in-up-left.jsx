import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tg8c0o6ml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tg8c0o6ml"/>`,
		"fallback": "qingicon:circle-arrow-in-up-left",
	});
}

export default Component;
