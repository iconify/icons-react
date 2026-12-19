import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fvaai_76q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fvaai_76q"/>`,
		"fallback": "qingicon:char-square-letter-w",
	});
}

export default Component;
