import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bd4raz2be.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/o/o6-3men5p.css';
import '../../css/m/mea39bccv.css';
import '../../css/k/k9uuk5biv.css';
import '../../css/j/j5tmklbel.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGEae4vysX" clipPathUnits="userSpaceOnUse"><path class="bd4raz2be"/></clipPath><mask id="SVGeZ7wBcfU" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="o6-3men5p"/><path class="mea39bccv"/></mask></defs><g mask="url(#SVGeZ7wBcfU)"><path class="k9uuk5biv"/></g><g clip-path="url(#SVGEae4vysX)"><path class="j5tmklbel"/></g></g>`,
		"fallback": "kubai-duotone:database",
	});
}

export default Component;
