import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/v/v49ck4gac.css';
import '../../css/b/b4u6tk2gq.css';
import '../../css/a/add4q_b2t.css';
import '../../css/z/z_9pbmbxk.css';
import '../../css/e/el0utyb1k.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG4NFAucPM" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="v49ck4gac"/></mask></defs><g mask="url(#SVG4NFAucPM)"><path class="b4u6tk2gq"/></g><g mask="url(#SVG4NFAucPM)"><path class="add4q_b2t"/></g><g mask="url(#SVG4NFAucPM)"><path class="z_9pbmbxk"/></g><path class="el0utyb1k"/></g>`,
		"fallback": "kubai-duotone:slideshow",
	});
}

export default Component;
