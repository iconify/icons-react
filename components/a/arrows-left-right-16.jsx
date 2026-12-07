import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bo8_hwtss.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bo8_hwtss"/>`,
		"fallback": "qlementine-icons:arrows-left-right-16",
	});
}

export default Component;
