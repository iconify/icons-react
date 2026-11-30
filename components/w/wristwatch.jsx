import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t9hok1a2r.css';
import '../../css/s/s16zmt6zr.css';
import '../../css/e/ed21_bc4h.css';
import '../../css/z/zso__8x9g.css';
import '../../css/t/t7jzf5h8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t9hok1a2r"/><path class="s16zmt6zr"/><path class="ed21_bc4h"/><path class="zso__8x9g"/><path class="t7jzf5h8x"/></g>`,
		"fallback": "kubai-line:wristwatch",
	});
}

export default Component;
