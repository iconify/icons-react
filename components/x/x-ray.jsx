import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f8dfejiid.css';
import '../../css/h/hl-gnrjdv.css';
import '../../css/h/hbs58gv3l.css';
import '../../css/a/ajrv5l9ml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f8dfejiid"/><path class="hl-gnrjdv"/><path class="hbs58gv3l"/><path class="ajrv5l9ml"/></g>`,
		"fallback": "kubai-line:x-ray",
	});
}

export default Component;
