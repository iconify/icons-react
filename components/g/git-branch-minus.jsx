import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hxu8epb5d.css';
import '../../css/s/s6knaso7n.css';
import '../../css/h/hokn4yvtw.css';
import '../../css/e/e501tbp_h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hxu8epb5d"/><path class="s6knaso7n"/><path class="hokn4yvtw"/><path class="e501tbp_h"/></g>`,
		"fallback": "kubai-line:git-branch-minus",
	});
}

export default Component;
