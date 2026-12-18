import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9u7brqm.css';
import '../../css/a/a8t35zeeh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zr9u7brqm"/><path class="a8t35zeeh"/>`,
		"fallback": "pikaicons:whatsapp-contrast",
	});
}

export default Component;
