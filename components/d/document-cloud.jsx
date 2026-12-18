import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p02eo3bcx.css';
import '../../css/c/ckmyi-b5d.css';
import '../../css/k/krkg9ab3e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p02eo3bcx"/><path class="ckmyi-b5d"/><path class="krkg9ab3e"/></g>`,
		"fallback": "biskit:document-cloud",
	});
}

export default Component;
