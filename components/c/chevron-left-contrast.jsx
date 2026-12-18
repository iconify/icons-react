import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pqhnoywqv.css';
import '../../css/b/bwl880mzl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pqhnoywqv"/><path class="bwl880mzl"/>`,
		"fallback": "pikaicons:chevron-left-contrast",
	});
}

export default Component;
