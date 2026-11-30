import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pasb4sbao.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pasb4sbao"/>`,
		"fallback": "pinhead:3x3-grid",
	});
}

export default Component;
