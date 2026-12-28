import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m2bs5obef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m2bs5obef"/>`,
		"fallback": "vadivam:rectangle-vertical-arrow-down",
	});
}

export default Component;
