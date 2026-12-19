import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pd9i4_c-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pd9i4_c-z"/>`,
		"fallback": "qingicon:cloud-share",
	});
}

export default Component;
