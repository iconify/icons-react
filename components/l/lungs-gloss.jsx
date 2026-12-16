import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dth7c-p0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dth7c-p0f"/>`,
		"fallback": "withicons:lungs-gloss",
	});
}

export default Component;
