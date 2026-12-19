import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mxt7h-bas.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mxt7h-bas"/>`,
		"fallback": "qingicon:circle-dashed-dots-triangle",
	});
}

export default Component;
