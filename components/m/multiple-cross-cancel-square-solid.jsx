import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/owdb7eosx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="owdb7eosx"/>`,
		"fallback": "pikaicons:multiple-cross-cancel-square-solid",
	});
}

export default Component;
