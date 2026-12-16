import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/txfr11b_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="txfr11b_b"/>`,
		"fallback": "withicons:arrow-down-up-gloss",
	});
}

export default Component;
