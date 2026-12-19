import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/ggxhbtbbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ggxhbtbbz"/>`,
		"fallback": "qingicon:square-interaction-cursor",
	});
}

export default Component;
