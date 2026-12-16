import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b-w_kvt0u.css';
import '../../css/t/tx9p2h5dm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b-w_kvt0u"/><path class="tx9p2h5dm"/></g>`,
		"fallback": "tabler:circuit-diode-schottky",
	});
}

export default Component;
