import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mitwo008l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mitwo008l"/>`,
		"fallback": "vadivam:person-ellipse",
	});
}

export default Component;
