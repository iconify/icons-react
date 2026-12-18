import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n1v3uubeg.css';
import '../../css/k/k-sm-nbrg.css';
import '../../css/j/jsrtotble.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n1v3uubeg"/><path class="k-sm-nbrg"/><path class="jsrtotble"/></g>`,
		"fallback": "kubai-line:flower-tulip",
	});
}

export default Component;
