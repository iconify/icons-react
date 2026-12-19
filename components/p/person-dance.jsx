import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p47nlebir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p47nlebir"/>`,
		"fallback": "qingicon:person-dance",
	});
}

export default Component;
