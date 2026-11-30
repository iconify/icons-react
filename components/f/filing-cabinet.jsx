import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kph2e-b8a.css';
import '../../css/t/tjutxbbqq.css';
import '../../css/e/e5d30ablf.css';
import '../../css/l/lzw_4r7lu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kph2e-b8a"/><path class="tjutxbbqq"/><path class="e5d30ablf"/><path class="lzw_4r7lu"/></g>`,
		"fallback": "kubai-line:filing-cabinet",
	});
}

export default Component;
