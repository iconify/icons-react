import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v6750ekhs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v6750ekhs"/>`,
		"fallback": "qingicon:layout-3-columns-2-rows-wide",
	});
}

export default Component;
