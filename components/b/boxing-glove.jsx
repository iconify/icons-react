import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/db1icxbxv.css';
import '../../css/w/whrwbdbzq.css';
import '../../css/w/wehagntaz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="db1icxbxv"/><path class="whrwbdbzq"/><path class="wehagntaz"/></g>`,
		"fallback": "withicons-bauhaus:boxing-glove",
	});
}

export default Component;
