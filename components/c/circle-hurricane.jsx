import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yjgohhf1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yjgohhf1s"/>`,
		"fallback": "qingicon:circle-hurricane",
	});
}

export default Component;
