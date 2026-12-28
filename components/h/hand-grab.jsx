import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bouzhccvm.css';
import '../../css/y/ypy6ji1jq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bouzhccvm"/><path class="ypy6ji1jq"/></g>`,
		"fallback": "kubai-line:hand-grab",
	});
}

export default Component;
