import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wvtfgg_tx.css';
import '../../css/p/pk2e6izbr.css';
import '../../css/a/a6ww7hu6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wvtfgg_tx"/><path class="pk2e6izbr"/><path class="a6ww7hu6w"/></g>`,
		"fallback": "biskit:download-3",
	});
}

export default Component;
