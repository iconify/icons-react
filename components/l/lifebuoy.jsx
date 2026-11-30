import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cu7smv4ue.css';
import '../../css/f/fedcplz7w.css';
import '../../css/c/c9tguphck.css';
import '../../css/f/fa8ex9ojt.css';
import '../../css/j/jb7nahoqm.css';
import '../../css/s/sre6xzvez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cu7smv4ue"/><path class="fedcplz7w"/><path class="c9tguphck"/><path class="fa8ex9ojt"/><path class="jb7nahoqm"/><path class="sre6xzvez"/></g>`,
		"fallback": "kubai-line:lifebuoy",
	});
}

export default Component;
