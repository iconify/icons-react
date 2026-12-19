import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ie4976bhd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ie4976bhd"/>`,
		"fallback": "qingicon:arrow-fat-line-right",
	});
}

export default Component;
