import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m-2tsxb2u.css';
import '../../css/x/x096ecb-f.css';
import '../../css/j/jxpqm-lzn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m-2tsxb2u"/><path class="x096ecb-f"/><path class="jxpqm-lzn"/></g>`,
		"fallback": "kubai-line:download",
	});
}

export default Component;
