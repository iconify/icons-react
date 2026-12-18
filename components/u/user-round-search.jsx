import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sol0tq0jl.css';
import '../../css/r/rzcskettu.css';
import '../../css/n/nmga025tq.css';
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
		"content": `<g class="nrj6p8qat"><path class="sol0tq0jl"/><path class="rzcskettu"/><path class="nmga025tq"/><path class="kk-q2bcyr"/><path class="z44n2cbli"/></g>`,
		"fallback": "kubai-line:user-round-search",
	});
}

export default Component;
