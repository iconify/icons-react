import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kyi43iblt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kyi43iblt"/>`,
		"fallback": "vadivam:arrows-to-axis-dashed-horizontal",
	});
}

export default Component;
