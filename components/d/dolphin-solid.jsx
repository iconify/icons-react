import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sa3mif6xz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sa3mif6xz wm-k"/>`,
		"fallback": "withicons:dolphin-solid",
	});
}

export default Component;
