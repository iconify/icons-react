import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c6_atlbbz.css';
import '../../css/d/dehdkzbxg.css';
import '../../css/x/x35vmgmcu.css';
import '../../css/y/yq8mknbbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c6_atlbbz"/><path class="dehdkzbxg"/><path class="x35vmgmcu"/><path class="yq8mknbbv"/></g>`,
		"fallback": "kubai-line:folder-kanban",
	});
}

export default Component;
