import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zht9kxbih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zht9kxbih"/>`,
		"fallback": "qingicon:apps-square-plus",
	});
}

export default Component;
