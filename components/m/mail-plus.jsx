import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yfw0fabsp.css';
import '../../css/y/ygt7e-v9m.css';
import '../../css/a/a1xqah9ov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yfw0fabsp"/><path class="ygt7e-v9m"/><path class="a1xqah9ov"/></g>`,
		"fallback": "kubai-line:mail-plus",
	});
}

export default Component;
