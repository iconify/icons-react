import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-p17h39e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z-p17h39e"/>`,
		"fallback": "vadivam:rows-2-plus-bottom",
	});
}

export default Component;
