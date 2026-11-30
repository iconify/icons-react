import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yht_00byp.css';
import '../../css/y/y9k17c_hf.css';
import '../../css/c/cjeufchxw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="yht_00byp"/><path class="y9k17c_hf"/><path class="cjeufchxw"/></g>`,
		"fallback": "kubai-line:image",
	});
}

export default Component;
