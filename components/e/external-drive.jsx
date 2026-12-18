import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/t/ts9h8t-4a.css';
import '../../css/d/d8fwwobgp.css';
import '../../css/k/kp-xz3ahg.css';
import '../../css/x/x-ejgdczq.css';
import '../../css/w/wvm-5kbho.css';
import '../../css/p/p3v13kjfe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="ts9h8t-4a"/><path class="d8fwwobgp"/><path class="kp-xz3ahg"/><path class="x-ejgdczq"/><path class="wvm-5kbho"/><path class="p3v13kjfe"/></g>`,
		"fallback": "biskit:external-drive",
	});
}

export default Component;
