import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i-i38hogp.css';
import '../../css/e/eesmhrb3w.css';
import '../../css/r/rlo4zdngn.css';
import '../../css/x/xslsg6y7o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="i-i38hogp"/><path class="eesmhrb3w"/><path class="rlo4zdngn"/><path class="xslsg6y7o"/></g>`,
		"fallback": "kubai-line:user-search",
	});
}

export default Component;
