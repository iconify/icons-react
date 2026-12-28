import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/otq9uqbxn.css';
import '../../css/r/r5fvkublo.css';
import '../../css/p/prfa7n2xo.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="otq9uqbxn"/><path class="r5fvkublo"/><path class="prfa7n2xo"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:mic-ai",
	});
}

export default Component;
