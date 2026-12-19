import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xzyi4pb0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xzyi4pb0l"/>`,
		"fallback": "iconaut:table-dictionary-solid",
	});
}

export default Component;
