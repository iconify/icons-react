import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zkkmmbc3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="zkkmmbc3x"/>`,
		"fallback": "pikaicons:file-solid",
	});
}

export default Component;
