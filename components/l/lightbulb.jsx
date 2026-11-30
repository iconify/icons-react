import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/o2odfcc8g.css';
import '../../css/q/q16jy4ofs.css';
import '../../css/i/ivjssibyj.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="o2odfcc8g"/><path class="q16jy4ofs"/><path class="ivjssibyj"/></g>`,
		"fallback": "kubai-duotone:lightbulb",
	});
}

export default Component;
