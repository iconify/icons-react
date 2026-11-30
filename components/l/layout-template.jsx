import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kec1r46yd.css';
import '../../css/n/n3bfq2lsn.css';
import '../../css/k/ka4r9abbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kec1r46yd"/><path class="n3bfq2lsn"/><path class="ka4r9abbl"/></g>`,
		"fallback": "kubai-line:layout-template",
	});
}

export default Component;
