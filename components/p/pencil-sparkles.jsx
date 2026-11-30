import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ilrvv0bky.css';
import '../../css/s/sp5wxqxzt.css';
import '../../css/a/abev29h5u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ilrvv0bky"/><path class="sp5wxqxzt"/><path class="abev29h5u"/></g>`,
		"fallback": "kubai-line:pencil-sparkles",
	});
}

export default Component;
