import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xi3qttt0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xi3qttt0g"/>`,
		"fallback": "kubai-line:plane",
	});
}

export default Component;
