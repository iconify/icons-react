import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bo99n8b9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bo99n8b9a"/>`,
		"fallback": "iconaut:postgresql-solid",
	});
}

export default Component;
