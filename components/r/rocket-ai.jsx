import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nl97mc0ud.css';
import '../../css/r/rziiy_uhp.css';
import '../../css/n/nbcanpqmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nl97mc0ud"/><path class="rziiy_uhp"/><path class="nbcanpqmy"/></g>`,
		"fallback": "kubai-line:rocket-ai",
	});
}

export default Component;
