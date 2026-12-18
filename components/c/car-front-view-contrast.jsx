import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ku3hctbql.css';
import '../../css/u/u0_wx6brx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ku3hctbql"/><path class="u0_wx6brx"/>`,
		"fallback": "pikaicons:car-front-view-contrast",
	});
}

export default Component;
