import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dy20v6bqb.css';
import '../../css/z/zl_frebdc.css';
import '../../css/c/c48ahdn6d.css';
import '../../css/c/cw1s67bcz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dy20v6bqb"/><path class="zl_frebdc"/><path class="c48ahdn6d"/><path class="cw1s67bcz"/></g>`,
		"fallback": "kubai-line:backpack",
	});
}

export default Component;
