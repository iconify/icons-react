import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ix1374rts.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ix1374rts"/>`,
		"fallback": "material-icon-theme:blood",
	});
}

export default Component;
