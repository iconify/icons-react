import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xe991fdov.css';
import '../../css/x/xf54c_h9f.css';
import '../../css/k/k0odcibcl.css';
import '../../css/t/txvf_3p6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xe991fdov"/><path class="xf54c_h9f"/><path class="k0odcibcl"/><path class="txvf_3p6k"/></g>`,
		"fallback": "kubai-line:sync",
	});
}

export default Component;
