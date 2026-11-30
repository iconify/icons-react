import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/r7w06xb7n.css';
import '../../css/m/m8qai_bfm.css';
import '../../css/c/cjeufchxw.css';
import '../../css/p/pdee7ql5a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="r7w06xb7n"/><path class="m8qai_bfm"/><path class="cjeufchxw"/><path class="pdee7ql5a"/></g>`,
		"fallback": "kubai-line:image-down",
	});
}

export default Component;
