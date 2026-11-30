import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x6on2ibtv.css';
import '../../css/t/t4asqkb3f.css';
import '../../css/b/bvuzsdb7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x6on2ibtv"/><path class="t4asqkb3f"/><path class="bvuzsdb7r"/></g>`,
		"fallback": "kubai-line:clapperboard",
	});
}

export default Component;
