import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/euaplsu-y.css';
import '../../css/s/s4hstrbbl.css';
import '../../css/o/okqyvybqd.css';
import '../../css/q/qgavf1b6d.css';
import '../../css/k/krarszb5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="euaplsu-y wm-k"/><path class="s4hstrbbl wm-a"/><path class="okqyvybqd wm-shadow"/><path class="qgavf1b6d wm-k"/><path class="krarszb5f wm-a"/></g>`,
		"fallback": "withicons:sliders-horizontal-engrave",
	});
}

export default Component;
