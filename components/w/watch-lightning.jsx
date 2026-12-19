import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xocc028as.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xocc028as"/>`,
		"fallback": "qingicon:watch-lightning",
	});
}

export default Component;
