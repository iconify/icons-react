import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/e/e3sbeusff.css';
import '../../css/y/y7g3r1wkf.css';
import '../../css/m/mwdlutbzj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="e3sbeusff"/><path class="y7g3r1wkf"/><path class="mwdlutbzj"/></g>`,
		"fallback": "hugeicons:mail-account-01",
	});
}

export default Component;
