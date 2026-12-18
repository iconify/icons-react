import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hpej-_b0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hpej-_b0t"/>`,
		"fallback": "pikaicons:framer-solid",
	});
}

export default Component;
