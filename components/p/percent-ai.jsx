import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r1jlglarp.css';
import '../../css/j/jujagsblc.css';
import '../../css/g/gk2q9hcyz.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r1jlglarp"/><path class="jujagsblc"/><path class="gk2q9hcyz"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:percent-ai",
	});
}

export default Component;
