import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f7iu2qb4g.css';
import '../../css/q/qn4zopbko.css';
import '../../css/i/i92z91bld.css';
import '../../css/f/fr43l3loy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f7iu2qb4g"/><path class="qn4zopbko"/><path class="i92z91bld"/><path class="fr43l3loy"/></g>`,
		"fallback": "kubai-line:ruler",
	});
}

export default Component;
