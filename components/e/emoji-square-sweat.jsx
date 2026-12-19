import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aq8olqv4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aq8olqv4j"/>`,
		"fallback": "qingicon:emoji-square-sweat",
	});
}

export default Component;
