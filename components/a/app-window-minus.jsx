import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vrpfs50ml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vrpfs50ml"/>`,
		"fallback": "vadivam:app-window-minus",
	});
}

export default Component;
