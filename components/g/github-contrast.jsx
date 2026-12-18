import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p6gqiib9w.css';
import '../../css/b/bnz11jbei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="p6gqiib9w"/><path class="bnz11jbei"/>`,
		"fallback": "pikaicons:github-contrast",
	});
}

export default Component;
