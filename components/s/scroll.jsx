import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iek-6lbrt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iek-6lbrt"/>`,
		"fallback": "vadivam:scroll",
	});
}

export default Component;
