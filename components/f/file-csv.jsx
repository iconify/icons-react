import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fvp8qvq4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fvp8qvq4o"/>`,
		"fallback": "qingicon:file-csv",
	});
}

export default Component;
