import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wjuv5nbkc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wjuv5nbkc"/>`,
		"fallback": "qingicon:forward-10s",
	});
}

export default Component;
