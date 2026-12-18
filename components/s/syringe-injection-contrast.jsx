import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lfz9kw67s.css';
import '../../css/j/j4ugrvbks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lfz9kw67s"/><path class="j4ugrvbks"/>`,
		"fallback": "pikaicons:syringe-injection-contrast",
	});
}

export default Component;
