import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/om3yp8_ls.css';
import '../../css/q/qzx3dtb3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="om3yp8_ls"/><path class="qzx3dtb3u"/></g>`,
		"fallback": "kubai-line:pin",
	});
}

export default Component;
