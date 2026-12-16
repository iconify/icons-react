import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tcwrot68z.css';
import '../../css/f/f1tcv5i-u.css';
import '../../css/w/whsu19bde.css';
import '../../css/u/ux6ptt48c.css';
import '../../css/e/e7qc-kbcv.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tcwrot68z"/><path class="f1tcv5i-u"/><path class="whsu19bde"/><path class="ux6ptt48c"/><path class="e7qc-kbcv"/>`,
		"fallback": "selfhst:oscova-agents-light",
	});
}

export default Component;
