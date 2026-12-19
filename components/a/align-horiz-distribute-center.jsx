import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xujmvtb9s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xujmvtb9s"/>`,
		"fallback": "qingicon:align-horiz-distribute-center",
	});
}

export default Component;
