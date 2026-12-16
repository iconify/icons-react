import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lcc7hcbtj.css';
import '../../css/a/a9buk_fge.css';
import '../../css/u/uldj1revw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lcc7hcbtj wm-k"/><path class="a9buk_fge wm-a"/><path class="uldj1revw wm-k"/></g>`,
		"fallback": "withicons:crutch",
	});
}

export default Component;
