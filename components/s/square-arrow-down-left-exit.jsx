import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/puwzxqbli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="puwzxqbli"/>`,
		"fallback": "vadivam:square-arrow-down-left-exit",
	});
}

export default Component;
