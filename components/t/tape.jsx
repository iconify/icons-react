import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sbkpu8b6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sbkpu8b6b"/>`,
		"fallback": "qingicon:tape",
	});
}

export default Component;
