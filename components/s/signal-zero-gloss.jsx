import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erafydg9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erafydg9m"/>`,
		"fallback": "withicons:signal-zero-gloss",
	});
}

export default Component;
