import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n3dekfb-o.css';
import '../../css/x/xlva0cbfn.css';
import '../../css/o/oo5vp5bgi.css';
import '../../css/r/rizhbdw2i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n3dekfb-o"/><path class="xlva0cbfn"/><path class="oo5vp5bgi"/><path class="rizhbdw2i"/></g>`,
		"fallback": "kubai-line:cactus",
	});
}

export default Component;
