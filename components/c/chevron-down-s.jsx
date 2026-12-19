import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zkz2tlb3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zkz2tlb3p"/>`,
		"fallback": "qingicon:chevron-down-s",
	});
}

export default Component;
