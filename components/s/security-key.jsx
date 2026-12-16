import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lga4hkvvl.css';
import '../../css/t/tybs600rb.css';
import '../../css/j/ja7xr25-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="lga4hkvvl"/><path class="tybs600rb"/><path class="ja7xr25-z"/></g>`,
		"fallback": "kubai-line:security-key",
	});
}

export default Component;
