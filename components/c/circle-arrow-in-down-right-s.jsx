import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tph6vji2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tph6vji2j"/>`,
		"fallback": "qingicon:circle-arrow-in-down-right-s",
	});
}

export default Component;
