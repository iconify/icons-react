import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f38rbibho.css';
import '../../css/r/rzcskettu.css';
import '../../css/e/es8w86b6b.css';
import '../../css/k/kk-q2bcyr.css';
import '../../css/z/z44n2cbli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f38rbibho"/><path class="rzcskettu"/><path class="es8w86b6b"/><path class="kk-q2bcyr"/><path class="z44n2cbli"/></g>`,
		"fallback": "kubai-line:user-round-search",
	});
}

export default Component;
