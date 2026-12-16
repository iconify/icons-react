import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/l386-pjui.css';
import '../../css/k/kjcsnsbyq.css';
import '../../css/c/cyq64fbts.css';
import '../../css/x/xrobvhbst.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="l386-pjui"/><path class="kjcsnsbyq wm-k"/><path class="cyq64fbts wm-k"/><path class="wm-a xrobvhbst"/></g>`,
		"fallback": "withicons:gift-stack-sketch",
	});
}

export default Component;
