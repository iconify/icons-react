import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xi7lsf_5t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xi7lsf_5t"/>`,
		"fallback": "qingicon:shape-heart",
	});
}

export default Component;
