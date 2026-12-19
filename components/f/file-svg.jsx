import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c9zeu9b5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c9zeu9b5i"/>`,
		"fallback": "qingicon:file-svg",
	});
}

export default Component;
