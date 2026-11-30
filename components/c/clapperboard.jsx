import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/o/o00l93qit.css';
import '../../css/v/vemr566xx.css';
import '../../css/n/nmex2eb5t.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGJYIQUb7B" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="o00l93qit"/></mask></defs><path class="vemr566xx"/><g mask="url(#SVGJYIQUb7B)"><path class="nmex2eb5t"/></g></g>`,
		"fallback": "kubai-duotone:clapperboard",
	});
}

export default Component;
