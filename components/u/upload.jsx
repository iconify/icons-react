import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/p/pg_x3o-dm.css';
import '../../css/b/bh_mq16le.css';
import '../../css/t/trfcvgbhi.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGgOr1Pe2a" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="pg_x3o-dm"/></mask></defs><g mask="url(#SVGgOr1Pe2a)" transform="translate(-.664 -.664)scale(1.083)"><path class="bh_mq16le"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="trfcvgbhi"/></g>`,
		"fallback": "kubai-duotone:upload",
	});
}

export default Component;
