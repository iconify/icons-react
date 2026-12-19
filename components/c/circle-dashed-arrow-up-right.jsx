import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tb6o5p6-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tb6o5p6-z"/>`,
		"fallback": "qingicon:circle-dashed-arrow-up-right",
	});
}

export default Component;
