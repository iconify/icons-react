import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nku9tv6jq.css';
import '../../css/j/jpdq7ob0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nku9tv6jq"/><path class="jpdq7ob0y"/></g>`,
		"fallback": "kubai-line:git-commit-vertical",
	});
}

export default Component;
