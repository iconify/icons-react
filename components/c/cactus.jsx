import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n3dekfb-o.css';
import '../../css/f/ffl_rdbti.css';
import '../../css/n/n391qfl3r.css';
import '../../css/r/rizhbdw2i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n3dekfb-o"/><path class="ffl_rdbti"/><path class="n391qfl3r"/><path class="rizhbdw2i"/></g>`,
		"fallback": "kubai-line:cactus",
	});
}

export default Component;
