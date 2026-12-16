import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/e/en33fhgen.css';
import '../../css/x/x12kt1bnu.css';
import '../../css/e/e-m1i5bgg.css';
import '../../css/v/vnyb08bmk.css';
import '../../css/p/pdm4jiogk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="en33fhgen wm-deco"/><path class="wm-deco x12kt1bnu"/><path class="e-m1i5bgg wm-k"/><path class="vnyb08bmk wm-a"/><path class="pdm4jiogk wm-a"/></g>`,
		"fallback": "withicons:square-split-horizontal-blueprint",
	});
}

export default Component;
