import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rf7gtyasi.css';
import '../../css/l/lnpx1_56e.css';
import '../../css/y/ypj397afe.css';
import '../../css/i/iribqlbjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="rf7gtyasi"/><path class="lnpx1_56e"/><path class="ypj397afe"/><path class="iribqlbjx"/></g>`,
		"fallback": "kubai-line:mail-question-mark",
	});
}

export default Component;
