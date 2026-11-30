import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k3voltf9l.css';
import '../../css/s/s36ocdbwf.css';
import '../../css/v/vfjjivetc.css';
import '../../css/k/kc6ohme1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k3voltf9l"/><path class="s36ocdbwf"/><path class="vfjjivetc"/><path class="kc6ohme1m"/></g>`,
		"fallback": "kubai-line:radio",
	});
}

export default Component;
