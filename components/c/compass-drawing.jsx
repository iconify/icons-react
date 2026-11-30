import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/da5fvjbsy.css';
import '../../css/x/xja9o_brc.css';
import '../../css/y/yw5qwpbaf.css';
import '../../css/d/dwdfnxbpj.css';
import '../../css/o/o-pvrcwet.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="da5fvjbsy"/><path class="xja9o_brc"/><path class="yw5qwpbaf"/><path class="dwdfnxbpj"/><path class="o-pvrcwet"/></g>`,
		"fallback": "kubai-line:compass-drawing",
	});
}

export default Component;
