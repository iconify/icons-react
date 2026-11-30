import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oo9_jrbym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oo9_jrbym"/>`,
		"fallback": "kineticons:jfrog-pipelines-logo",
	});
}

export default Component;
