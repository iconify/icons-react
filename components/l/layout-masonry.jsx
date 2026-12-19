import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/os4q86bfn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="os4q86bfn"/>`,
		"fallback": "qingicon:layout-masonry",
	});
}

export default Component;
