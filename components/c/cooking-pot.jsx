import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kyaqul8bo.css';
import '../../css/a/arfwosbro.css';
import '../../css/g/gj4xbln1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kyaqul8bo"/><path class="arfwosbro"/><path class="gj4xbln1q"/></g>`,
		"fallback": "kubai-line:cooking-pot",
	});
}

export default Component;
