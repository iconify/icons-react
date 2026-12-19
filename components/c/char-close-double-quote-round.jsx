import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r9zp3tb2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r9zp3tb2j"/>`,
		"fallback": "qingicon:char-close-double-quote-round",
	});
}

export default Component;
