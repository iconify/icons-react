import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yam-ag1vo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yam-ag1vo"/>`,
		"fallback": "qingicon:database",
	});
}

export default Component;
