import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bohcimbac.css';
import '../../css/o/oczkaacmp.css';
import '../../css/f/fz9wgmb0x.css';
import '../../css/a/arfwosbro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bohcimbac"/><path class="oczkaacmp"/><path class="fz9wgmb0x"/><path class="arfwosbro"/></g>`,
		"fallback": "kubai-line:basket",
	});
}

export default Component;
