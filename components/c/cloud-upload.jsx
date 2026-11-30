import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/kicg9fu8x.css';
import '../../css/k/k66cqubyt.css';
import '../../css/d/dhznm9zpm.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGQYIOcc5P" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="kicg9fu8x"/></mask></defs><g mask="url(#SVGQYIOcc5P)"><path class="k66cqubyt"/></g><path class="dhznm9zpm"/></g>`,
		"fallback": "kubai-duotone:cloud-upload",
	});
}

export default Component;
