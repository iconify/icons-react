import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/apc20z81b.css';
import '../../css/n/nthe9xh3p.css';
import '../../css/y/yxkf2hbcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="apc20z81b"/><path class="nthe9xh3p"/><path class="yxkf2hbcb"/></g>`,
		"fallback": "kubai-line:align-end-vertical",
	});
}

export default Component;
