import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k0q97i18w.css';
import '../../css/e/epptkhvcx.css';
import '../../css/r/rzkjfnbpj.css';
import '../../css/n/nwtc6husr.css';
import '../../css/w/wzswvrysg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k0q97i18w"/><path class="epptkhvcx"/><path class="rzkjfnbpj"/><path class="nwtc6husr"/><path class="wzswvrysg"/></g>`,
		"fallback": "fmicon:card-coin-outline",
	});
}

export default Component;
