import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uf1riybaw.css';
import '../../css/q/qp9lrjw8a.css';
import '../../css/o/oh6y9xbim.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uf1riybaw"/><path class="qp9lrjw8a"/><path class="oh6y9xbim"/></g>`,
		"fallback": "kubai-line:mic",
	});
}

export default Component;
