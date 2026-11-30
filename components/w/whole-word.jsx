import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gfi5qyc1x.css';
import '../../css/k/k75vudc8j.css';
import '../../css/b/brl8nabcj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gfi5qyc1x"/><path class="k75vudc8j"/><path class="brl8nabcj"/></g>`,
		"fallback": "kubai-line:whole-word",
	});
}

export default Component;
