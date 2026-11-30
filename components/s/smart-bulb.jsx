import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/o2odfcc8g.css';
import '../../css/q/q16jy4ofs.css';
import '../../css/q/q44vtyb-i.css';
import '../../css/a/a71jv3bda.css';
import '../../css/e/eywuiebdg.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="o2odfcc8g"/><path class="q16jy4ofs"/><path class="q44vtyb-i"/><path class="a71jv3bda"/><path class="eywuiebdg"/></g>`,
		"fallback": "kubai-duotone:smart-bulb",
	});
}

export default Component;
