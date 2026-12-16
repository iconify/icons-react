import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/k/kqxebobai.css';
import '../../css/x/x09zkcj2l.css';
import '../../css/c/cf3uzcrzx.css';
import '../../css/w/wwdwrobzy.css';
import '../../css/h/hinit6bnp.css';
import '../../css/i/if8scnbfc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="kqxebobai wm-deco"/><path class="wm-deco x09zkcj2l"/><path class="cf3uzcrzx wm-deco"/><path class="wm-k wwdwrobzy"/><path class="hinit6bnp wm-a"/><path class="if8scnbfc wm-k"/></g>`,
		"fallback": "withicons:calendar-fold-blueprint",
	});
}

export default Component;
