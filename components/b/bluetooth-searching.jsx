import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rszhwsbgj.css';
import '../../css/a/a8lfowb_c.css';
import '../../css/o/omvtwrb8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rszhwsbgj"/><path class="a8lfowb_c"/><path class="omvtwrb8y"/></g>`,
		"fallback": "kubai-line:bluetooth-searching",
	});
}

export default Component;
