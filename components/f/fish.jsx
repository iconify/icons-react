import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zzh5-obrp.css';
import '../../css/m/my7h87uae.css';
import '../../css/c/ce-qa6ptl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zzh5-obrp"/><path class="my7h87uae"/><path class="ce-qa6ptl"/></g>`,
		"fallback": "kubai-line:fish",
	});
}

export default Component;
