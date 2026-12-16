import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r7kr0gb4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r7kr0gb4s"/>`,
		"fallback": "iconaut:vector-line-solid",
	});
}

export default Component;
