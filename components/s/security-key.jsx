import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m16zpsz_a.css';
import '../../css/q/qnj95gbwo.css';
import '../../css/q/qhm66fbwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="m16zpsz_a"/><path class="qnj95gbwo"/><path class="qhm66fbwv"/></g>`,
		"fallback": "kubai-line:security-key",
	});
}

export default Component;
