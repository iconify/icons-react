import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qplkczkha.css';
import '../../css/b/bzbryizgz.css';
import '../../css/c/czik2qvwl.css';
import '../../css/s/sgi-yngfy.css';
import '../../css/q/qr_ea695g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qplkczkha"/><path class="bzbryizgz"/><path class="czik2qvwl"/><path class="sgi-yngfy"/><path class="qr_ea695g"/></g>`,
		"fallback": "kubai-line:server-rack",
	});
}

export default Component;
