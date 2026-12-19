import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wbctb6ber.css';
import '../../css/j/jzcfkccxe.css';
import '../../css/q/qwozmi5_e.css';
import '../../css/o/o5tgxbcef.css';
import '../../css/b/bcmjqbcxn.css';
import '../../css/q/qcp2s7bnm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wbctb6ber"/><path class="jzcfkccxe"/><path class="qwozmi5_e"/><path class="o5tgxbcef"/><path class="bcmjqbcxn"/><path class="qcp2s7bnm"/></g>`,
		"fallback": "fmicon:translate-bulk",
	});
}

export default Component;
