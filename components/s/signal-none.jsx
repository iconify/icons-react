import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nkmzp4txj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nkmzp4txj"/>`,
		"fallback": "qingicon:signal-none",
	});
}

export default Component;
