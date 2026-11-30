import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/boiy3wqyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="boiy3wqyq"/>`,
		"fallback": "kineticons:react-query-logo",
	});
}

export default Component;
