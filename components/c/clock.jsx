import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f4a551t4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f4a551t4p"/>`,
		"fallback": "pikaicons:clock",
	});
}

export default Component;
