import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n-6r8t3uc.css';
import '../../css/b/brc6oekaj.css';
import '../../css/a/avcmttbcv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n-6r8t3uc"/><path class="brc6oekaj"/><path class="avcmttbcv"/></g>`,
		"fallback": "kubai-line:percent",
	});
}

export default Component;
