import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lue-90bvu.css';
import '../../css/k/kybv6g2gj.css';
import '../../css/l/lzw_4r7lu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lue-90bvu"/><path class="kybv6g2gj"/><path class="lzw_4r7lu"/></g>`,
		"fallback": "kubai-line:passport",
	});
}

export default Component;
