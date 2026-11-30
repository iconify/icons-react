import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jzx5cs8ie.css';
import '../../css/n/n9y4-qbld.css';
import '../../css/d/d1e0zi2-e.css';
import '../../css/a/a1xqah9ov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jzx5cs8ie"/><path class="n9y4-qbld"/><path class="d1e0zi2-e"/><path class="a1xqah9ov"/></g>`,
		"fallback": "kubai-line:credit-card-plus",
	});
}

export default Component;
