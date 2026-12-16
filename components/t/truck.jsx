import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/cgh4-zbfo.css';
import '../../css/b/bqntf2bgl.css';
import '../../css/i/i9qt9v-vo.css';
import '../../css/t/tpw3ihbjl.css';
import '../../css/x/x8iswkbju.css';
import '../../css/l/lvsv4_b-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="cgh4-zbfo wm-shadow"/><path class="bqntf2bgl wm-shadow"/><path class="i9qt9v-vo"/><path class="tpw3ihbjl"/><path class="x8iswkbju"/><path class="lvsv4_b-t"/></g>`,
		"fallback": "withicons-brutal:truck",
	});
}

export default Component;
