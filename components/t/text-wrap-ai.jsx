import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t-85iu_4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t-85iu_4y"/>`,
		"fallback": "qingicon:text-wrap-ai",
	});
}

export default Component;
