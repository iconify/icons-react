import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s7-mno2wc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s7-mno2wc"/>`,
		"fallback": "qingicon:medal-third",
	});
}

export default Component;
