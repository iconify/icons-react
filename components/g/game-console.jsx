import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n-7a_ebed.css';
import '../../css/d/djrnr_muo.css';
import '../../css/r/rm9qzmdcf.css';
import '../../css/t/tpvas01js.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="n-7a_ebed"/><path class="djrnr_muo"/><path class="rm9qzmdcf"/><path class="tpvas01js"/></g>`,
		"fallback": "kubai-line:game-console",
	});
}

export default Component;
