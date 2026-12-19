import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rgd2wvbpp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rgd2wvbpp"/>`,
		"fallback": "qingicon:uikit-tab",
	});
}

export default Component;
