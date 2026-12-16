import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gr70k1bwd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gr70k1bwd"/>`,
		"fallback": "meteor-icons:github-copilot",
	});
}

export default Component;
