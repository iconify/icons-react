import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/prseq_bsa.css';
import '../../css/t/toaluovbl.css';
import '../../css/e/eh98rqbag.css';
import '../../css/f/fci0qxovn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="prseq_bsa"/><path class="toaluovbl"/><path class="eh98rqbag"/><path class="fci0qxovn"/></g>`,
		"fallback": "kubai-line:contact-round",
	});
}

export default Component;
