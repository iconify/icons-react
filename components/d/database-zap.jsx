import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cru51pbba.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/h/hhk28wbdi.css';
import '../../css/y/yy-abtc8r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cru51pbba"/><path class="s-xpyac_b"/><path class="hhk28wbdi"/><path class="yy-abtc8r"/></g>`,
		"fallback": "kubai-line:database-zap",
	});
}

export default Component;
