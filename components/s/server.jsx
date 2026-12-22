import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nv21pmdrf.css';
import '../../css/f/fqzewobfn.css';
import '../../css/w/woku_ebjn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><rect class="nv21pmdrf"/><rect class="fqzewobfn"/><path class="woku_ebjn"/></g>`,
		"fallback": "struq:server",
	});
}

export default Component;
