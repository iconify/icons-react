import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tw1a9wf0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tw1a9wf0z"/>`,
		"fallback": "qingicon:sort-arrow-up-9-0",
	});
}

export default Component;
