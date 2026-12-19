import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pob30gbxo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pob30gbxo"/>`,
		"fallback": "qingicon:file-user",
	});
}

export default Component;
