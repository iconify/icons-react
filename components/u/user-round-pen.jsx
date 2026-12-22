import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aj8dctbdc.css';
import '../../css/r/rzcskettu.css';
import '../../css/u/un5uoccwb.css';
import '../../css/b/b1dd65a6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="aj8dctbdc"/><path class="rzcskettu"/><path class="un5uoccwb"/><path class="b1dd65a6t"/></g>`,
		"fallback": "kubai-line:user-round-pen",
	});
}

export default Component;
