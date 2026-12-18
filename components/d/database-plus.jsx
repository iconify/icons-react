import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sbslzx8ds.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/y/y40tmpzpt.css';
import '../../css/c/c5k0q2skj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sbslzx8ds"/><path class="s-xpyac_b"/><path class="y40tmpzpt"/><path class="c5k0q2skj"/></g>`,
		"fallback": "kubai-line:database-plus",
	});
}

export default Component;
