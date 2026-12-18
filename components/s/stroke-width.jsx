import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/onfzao37n.css';
import '../../css/c/ckkygsbht.css';
import '../../css/f/fq9dafb4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="onfzao37n"/><path class="ckkygsbht"/><path class="fq9dafb4v"/></g>`,
		"fallback": "kubai-line:stroke-width",
	});
}

export default Component;
