import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uwupswb-n.css';
import '../../css/q/qux79xbpw.css';
import '../../css/l/l9ciukyqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uwupswb-n"/><path class="qux79xbpw"/><path class="l9ciukyqs"/></g>`,
		"fallback": "kubai-line:leaf",
	});
}

export default Component;
