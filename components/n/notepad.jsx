import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/prseq_bsa.css';
import '../../css/a/aei-bqbjv.css';
import '../../css/s/sgi-yngfy.css';
import '../../css/s/skn_-3b1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="prseq_bsa"/><path class="aei-bqbjv"/><path class="sgi-yngfy"/><path class="skn_-3b1i"/></g>`,
		"fallback": "kubai-line:notepad",
	});
}

export default Component;
