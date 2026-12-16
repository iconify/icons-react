import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vcf5mxbrt.css';
import '../../css/d/d34e-148w.css';
import '../../css/s/seectvbdv.css';
import '../../css/g/gh-xu6u1e.css';
import '../../css/s/sy7kpcbuo.css';
import '../../css/f/fkk03z1eo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="vcf5mxbrt wm-k"/><path class="d34e-148w wm-s"/><path class="seectvbdv wm-shadow"/><path class="gh-xu6u1e wm-k"/><path class="sy7kpcbuo wm-a"/><path class="fkk03z1eo wm-s"/></g>`,
		"fallback": "withicons:image-up-engrave",
	});
}

export default Component;
