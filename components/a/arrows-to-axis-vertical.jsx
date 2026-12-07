import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r-wafu_8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r-wafu_8f"/>`,
		"fallback": "vadivam:arrows-to-axis-vertical",
	});
}

export default Component;
