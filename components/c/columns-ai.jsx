import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l2pzadf3f.css';
import '../../css/y/y6eukxbxd.css';
import '../../css/w/w5i16fbcl.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l2pzadf3f"/><path class="y6eukxbxd"/><path class="w5i16fbcl"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:columns-ai",
	});
}

export default Component;
