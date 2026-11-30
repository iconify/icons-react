import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-h9-dbpo.css';
import '../../css/z/zgx3h2ssu.css';
import '../../css/b/bva7-1bgf.css';
import '../../css/n/nbzyayb9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="j-h9-dbpo"/><path transform="matrix(.54 0 0 .54 5.52 5.52)" class="zgx3h2ssu"/><path transform="matrix(.54 0 0 .54 5.52 5.52)" class="bva7-1bgf"/><path transform="matrix(.54 0 0 .54 5.52 5.52)" class="nbzyayb9u"/></g>`,
		"fallback": "kubai-line:bell-circle",
	});
}

export default Component;
