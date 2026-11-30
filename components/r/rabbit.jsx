import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s4fsevb3w.css';
import '../../css/t/tcb07tbfx.css';
import '../../css/l/l-c5-mi2p.css';
import '../../css/z/ztcyv7h7c.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s4fsevb3w"/><path class="tcb07tbfx"/><path class="l-c5-mi2p"/><path class="ztcyv7h7c"/></g>`,
		"fallback": "kubai-duotone:rabbit",
	});
}

export default Component;
