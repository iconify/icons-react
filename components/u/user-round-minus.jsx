import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/df2m-eb3b.css';
import '../../css/r/rzcskettu.css';
import '../../css/a/aeu09wbhw.css';
import '../../css/h/h-3eqtbix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="df2m-eb3b"/><path class="rzcskettu"/><path class="aeu09wbhw"/><path class="h-3eqtbix"/></g>`,
		"fallback": "kubai-line:user-round-minus",
	});
}

export default Component;
