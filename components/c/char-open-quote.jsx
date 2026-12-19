import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yh1d3cbti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yh1d3cbti"/>`,
		"fallback": "qingicon:char-open-quote",
	});
}

export default Component;
