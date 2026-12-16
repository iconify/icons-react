import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/ks7c0diab.css';
import '../../css/d/d1do9fh2l.css';
import '../../css/f/ftmurqk5m.css';
import '../../css/t/tbi0zvb2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ks7c0diab wm-k"/><path class="d1do9fh2l wm-a"/><path class="ftmurqk5m wm-k"/><path class="tbi0zvb2e wm-a"/></g>`,
		"fallback": "withicons:snowboard-duo",
	});
}

export default Component;
