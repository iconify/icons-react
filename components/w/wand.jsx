import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f1fekr0me.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f1fekr0me"/>`,
		"fallback": "qingicon:wand",
	});
}

export default Component;
