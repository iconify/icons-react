import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/n/n7dp_cc9u.css';
import '../../css/d/dbjfc0b2q.css';
import '../../css/a/aagap0_0f.css';
import '../../css/a/ah3rwjb2j.css';
import '../../css/r/r-v6nsbrf.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGabnhXbBq" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="n7dp_cc9u"/></mask><mask id="SVG0w12jdxl" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="dbjfc0b2q"/></mask></defs><g mask="url(#SVG0w12jdxl)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGabnhXbBq)"><path class="aagap0_0f"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="ah3rwjb2j"/><path transform="translate(-.664 -.664)scale(1.083)" class="r-v6nsbrf"/></g>`,
		"fallback": "kubai-duotone:paper-shredder",
	});
}

export default Component;
