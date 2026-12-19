import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kf3e4cqjg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kf3e4cqjg"/>`,
		"fallback": "qingicon:user-settings",
	});
}

export default Component;
