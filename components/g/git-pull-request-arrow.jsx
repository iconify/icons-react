import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aag-7kbpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aag-7kbpg"/>`,
		"fallback": "qingicon:git-pull-request-arrow",
	});
}

export default Component;
