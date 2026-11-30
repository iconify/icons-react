import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rzfxczbkd.css';
import '../../css/s/sf2gu7bcp.css';
import '../../css/m/m39bphvvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rzfxczbkd"/><path class="sf2gu7bcp"/><path class="m39bphvvn"/></g>`,
		"fallback": "kubai-line:gallery-horizontal-end",
	});
}

export default Component;
