import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/osoxylbkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="osoxylbkm"/>`,
		"fallback": "iconaut:linux-mint-solid",
	});
}

export default Component;
