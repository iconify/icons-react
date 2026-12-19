import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xjn15q35u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xjn15q35u"/>`,
		"fallback": "qingicon:hd",
	});
}

export default Component;
