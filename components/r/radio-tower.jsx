import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pg1jqrbja.css';
import '../../css/i/iq00-pb-b.css';
import '../../css/g/gb1uyabqo.css';
import '../../css/b/buv_e2bwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pg1jqrbja"/><path class="iq00-pb-b"/><path class="gb1uyabqo"/><path class="buv_e2bwc"/></g>`,
		"fallback": "kubai-line:radio-tower",
	});
}

export default Component;
