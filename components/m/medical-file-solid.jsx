import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dxsqu3c9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="dxsqu3c9b"/>`,
		"fallback": "pikaicons:medical-file-solid",
	});
}

export default Component;
