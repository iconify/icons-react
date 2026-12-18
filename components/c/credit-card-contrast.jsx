import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x8d4_kbqb.css';
import '../../css/t/t0dwagwpv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x8d4_kbqb"/><path class="t0dwagwpv"/>`,
		"fallback": "pikaicons:credit-card-contrast",
	});
}

export default Component;
