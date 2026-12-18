import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qafj09h4h.css';
import '../../css/k/klz58abbn.css';
import '../../css/y/y4_g_gmis.css';
import '../../css/h/h7itqpdkz.css';
import '../../css/c/cevk389my.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qafj09h4h"/><path class="klz58abbn"/><path class="y4_g_gmis"/><path class="h7itqpdkz"/><path class="cevk389my"/></g>`,
		"fallback": "biskit:theater-mode-off",
	});
}

export default Component;
