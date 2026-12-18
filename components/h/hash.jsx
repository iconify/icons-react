import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/is6_vcctw.css';
import '../../css/n/n9h5_9byn.css';
import '../../css/c/cfsvdza7q.css';
import '../../css/l/lczr4xbba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="is6_vcctw"/><path class="n9h5_9byn"/><path class="cfsvdza7q"/><path class="lczr4xbba"/></g>`,
		"fallback": "kubai-line:hash",
	});
}

export default Component;
