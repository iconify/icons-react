import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/so51j7pae.css';
import '../../css/f/facn1g9on.css';
import '../../css/a/as86yhbof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="so51j7pae"/><path class="facn1g9on"/><path class="as86yhbof"/></g>`,
		"fallback": "kubai-line:sitemap",
	});
}

export default Component;
