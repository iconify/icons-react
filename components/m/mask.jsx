import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gncnap5sa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gncnap5sa"/>`,
		"fallback": "qingicon:mask",
	});
}

export default Component;
