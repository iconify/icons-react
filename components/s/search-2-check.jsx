import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nt_mmzr0e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nt_mmzr0e"/>`,
		"fallback": "qingicon:search-2-check",
	});
}

export default Component;
