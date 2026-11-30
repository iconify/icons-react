import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nmr3wpyqj.css';
import '../../css/e/e8ivk88qh.css';
import '../../css/s/s4gbc5bbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nmr3wpyqj"/><path class="e8ivk88qh"/><path class="s4gbc5bbh"/></g>`,
		"fallback": "kubai-line:cable",
	});
}

export default Component;
