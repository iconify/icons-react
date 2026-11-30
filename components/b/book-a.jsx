import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ivorxd0qf.css';
import '../../css/e/euo5xkb-i.css';
import '../../css/t/tilzio_2k.css';
import '../../css/w/wndrvnbqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ivorxd0qf"/><path class="euo5xkb-i"/><path class="tilzio_2k"/><path class="wndrvnbqf"/></g>`,
		"fallback": "kubai-line:book-a",
	});
}

export default Component;
