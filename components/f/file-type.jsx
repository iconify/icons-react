import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/l/lnmbjebjp.css';
import '../../css/j/j-heh34pv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="lnmbjebjp"/><path class="j-heh34pv"/></g>`,
		"fallback": "kubai-line:file-type",
	});
}

export default Component;
