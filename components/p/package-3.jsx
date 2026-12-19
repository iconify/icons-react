import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xwot686mi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xwot686mi"/>`,
		"fallback": "qingicon:package-3",
	});
}

export default Component;
