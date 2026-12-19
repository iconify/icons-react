import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iho5gyexi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iho5gyexi"/>`,
		"fallback": "qingicon:cloud-link-2",
	});
}

export default Component;
