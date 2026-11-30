import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b2cevfqth.css';
import '../../css/v/voa6stfmy.css';
import '../../css/k/ks3f8lpwv.css';
import '../../css/q/q15wggb4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="b2cevfqth"/><path class="voa6stfmy"/><path class="ks3f8lpwv"/><path class="q15wggb4k"/></g>`,
		"fallback": "kubai-line:hard-drive-download",
	});
}

export default Component;
