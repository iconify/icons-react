import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/ba-tep8ah.css';
import '../../css/l/le2016bne.css';
import '../../css/i/igcye4blv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ba-tep8ah"/><path class="le2016bne"/><path class="igcye4blv"/></g>`,
		"fallback": "kubai-line:ring-light",
	});
}

export default Component;
