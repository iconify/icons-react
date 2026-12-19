import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zl1ftibro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zl1ftibro"/>`,
		"fallback": "qingicon:layout-3-blocks-check",
	});
}

export default Component;
