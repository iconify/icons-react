import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g90ct_was.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g90ct_was"/>`,
		"fallback": "iconaut:headlight-mid-solid",
	});
}

export default Component;
