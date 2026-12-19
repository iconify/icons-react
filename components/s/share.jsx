import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h7qid4bqj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h7qid4bqj"/>`,
		"fallback": "qingicon:share",
	});
}

export default Component;
