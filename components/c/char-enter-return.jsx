import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vtdw47bek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vtdw47bek"/>`,
		"fallback": "qingicon:char-enter-return",
	});
}

export default Component;
