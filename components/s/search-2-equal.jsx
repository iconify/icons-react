import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x94wvlbhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x94wvlbhv"/>`,
		"fallback": "qingicon:search-2-equal",
	});
}

export default Component;
