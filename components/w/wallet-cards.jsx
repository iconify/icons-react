import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x_jczn_kl.css';
import '../../css/q/qtvwq0b1p.css';
import '../../css/y/ybemkcxfw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x_jczn_kl"/><path class="qtvwq0b1p"/><path class="ybemkcxfw"/></g>`,
		"fallback": "kubai-line:wallet-cards",
	});
}

export default Component;
