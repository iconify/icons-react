import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f8dfejiid.css';
import '../../css/u/u13jz7mit.css';
import '../../css/s/sn3i834of.css';
import '../../css/t/tk6c4pg0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f8dfejiid"/><path class="u13jz7mit"/><path class="sn3i834of"/><path class="tk6c4pg0r"/></g>`,
		"fallback": "kubai-line:treemap",
	});
}

export default Component;
