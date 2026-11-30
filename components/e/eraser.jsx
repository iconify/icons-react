import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/c/cjli8qblj.css';
import '../../css/e/e53fux-oj.css';
import '../../css/u/u8odj9mbp.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGDceqMcJa" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="cjli8qblj"/></mask></defs><g mask="url(#SVGDceqMcJa)" transform="translate(-.664 -.664)scale(1.083)"><path class="e53fux-oj"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="u8odj9mbp"/></g>`,
		"fallback": "kubai-duotone:eraser",
	});
}

export default Component;
