import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rovlavbcw.css';
import '../../css/a/ag998_b4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="rovlavbcw"/><path class="ag998_b4g"/></g>`,
		"fallback": "lucide-extended:leather-duotone",
	});
}

export default Component;
