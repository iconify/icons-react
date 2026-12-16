import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bsi4flb2h.css';
import '../../css/k/kavxrccrd.css';
import '../../css/a/a8vhm6b5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="bsi4flb2h wm-a"/><path class="kavxrccrd wm-k"/><path class="a8vhm6b5y wm-a"/></g>`,
		"fallback": "withicons:violin-sketch",
	});
}

export default Component;
