import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s459fybqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s459fybqk"/>`,
		"fallback": "withicons:arrow-right-left-solid",
	});
}

export default Component;
