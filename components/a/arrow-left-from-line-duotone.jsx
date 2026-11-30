import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zeou43bda.css';
import '../../css/l/lad5e7bhu.css';
import '../../css/d/ds--jac7t.css';
import '../../css/k/kj7yn7brs.css';
import '../../css/h/he7cpnbxn.css';
import '../../css/b/b_6ez9u7f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zeou43bda"/><path class="lad5e7bhu"/><path class="ds--jac7t"/><path class="kj7yn7brs"/><path class="he7cpnbxn"/><path class="b_6ez9u7f"/></g>`,
		"fallback": "kineticons:arrow-left-from-line-duotone",
	});
}

export default Component;
