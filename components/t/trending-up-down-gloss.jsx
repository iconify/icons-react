import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tuthlyb_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tuthlyb_t"/>`,
		"fallback": "withicons:trending-up-down-gloss",
	});
}

export default Component;
