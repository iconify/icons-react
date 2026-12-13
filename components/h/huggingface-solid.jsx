import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mlh5dr08r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mlh5dr08r"/>`,
		"fallback": "iconaut:huggingface-solid",
	});
}

export default Component;
