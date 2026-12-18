import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s41ygmbfn.css';
import '../../css/k/kfwqk-kfe.css';
import '../../css/f/fa4776znb.css';
import '../../css/m/mx7hcujqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="s41ygmbfn"/><path class="kfwqk-kfe"/><path class="fa4776znb"/><path class="mx7hcujqt"/></g>`,
		"fallback": "kubai-line:app-window-mac",
	});
}

export default Component;
