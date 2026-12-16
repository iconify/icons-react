import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/z-bhy7bcf.css';
import '../../css/r/robaa__jz.css';
import '../../css/u/uktdfubjw.css';
import '../../css/i/ick1ywbpj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-k z-bhy7bcf"/><path class="robaa__jz"/><path class="uktdfubjw"/><path class="ick1ywbpj wm-s"/></g>`,
		"fallback": "withicons-bauhaus:heading-4",
	});
}

export default Component;
