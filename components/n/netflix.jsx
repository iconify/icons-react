import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bcl0le9wk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bcl0le9wk"/>`,
		"fallback": "cbi:netflix",
	});
}

export default Component;
