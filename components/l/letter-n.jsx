import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/boyi4lnza.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="boyi4lnza"/>`,
		"fallback": "kineticons:letter-n",
	});
}

export default Component;
