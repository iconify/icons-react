import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ane_wvbhw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ane_wvbhw"/>`,
		"fallback": "qingicon:squares-union-arrow-down-left",
	});
}

export default Component;
