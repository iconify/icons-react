import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aj7pmsbei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aj7pmsbei"/>`,
		"fallback": "pikaicons:printer",
	});
}

export default Component;
