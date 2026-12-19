import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hwl5a-bsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hwl5a-bsr"/>`,
		"fallback": "qingicon:sort-arrow-down-a-z",
	});
}

export default Component;
