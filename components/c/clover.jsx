import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/ps2k4wu2u.css';
import '../../css/g/gbtahcb0s.css';
import '../../css/a/adef7yb5a.css';
import '../../css/f/fwkh9jood.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ps2k4wu2u"/><path class="gbtahcb0s"/><path class="adef7yb5a"/><path class="fwkh9jood"/></g>`,
		"fallback": "kubai-line:clover",
	});
}

export default Component;
