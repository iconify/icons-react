import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bg83niaed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bg83niaed"/>`,
		"fallback": "qingicon:char-circle-letter-h",
	});
}

export default Component;
