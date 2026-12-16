import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vcf5mxbrt.css';
import '../../css/t/tmkyukb7z.css';
import '../../css/r/rg63jcb9b.css';
import '../../css/g/gh-xu6u1e.css';
import '../../css/s/sy7kpcbuo.css';
import '../../css/b/bx26uc31a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="vcf5mxbrt wm-k"/><path class="tmkyukb7z wm-s"/><path class="rg63jcb9b wm-shadow"/><path class="gh-xu6u1e wm-k"/><path class="sy7kpcbuo wm-a"/><path class="bx26uc31a wm-s"/></g>`,
		"fallback": "withicons:image-down-engrave",
	});
}

export default Component;
