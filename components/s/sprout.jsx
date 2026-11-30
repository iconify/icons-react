import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/uingzubps.css';
import '../../css/b/bzswgsbkd.css';
import '../../css/h/hu0kktb7x.css';
import '../../css/d/ddj73ebbl.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGZdm6XiPg" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="uingzubps"/></mask><mask id="SVGNCbXPOWI" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="bzswgsbkd"/></mask></defs><g mask="url(#SVGNCbXPOWI)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGZdm6XiPg)"><path class="hu0kktb7x"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="ddj73ebbl"/></g>`,
		"fallback": "kubai-duotone:sprout",
	});
}

export default Component;
