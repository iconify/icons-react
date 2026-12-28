import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dltyx1bab.css';
import '../../css/f/f5k6qgbgv.css';
import '../../css/p/p9r4gheyd.css';
import '../../css/u/ua032wbyl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dltyx1bab"/><path class="f5k6qgbgv"/><path class="p9r4gheyd"/><path class="ua032wbyl"/></g>`,
		"fallback": "kubai-line:scale",
	});
}

export default Component;
