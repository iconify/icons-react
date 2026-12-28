import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/soomy3hjv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="soomy3hjv"/>`,
		"fallback": "vadivam:mail-open",
	});
}

export default Component;
