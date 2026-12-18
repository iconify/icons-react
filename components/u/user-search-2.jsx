import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/r/rxkj-vbye.css';
import '../../css/k/kl3ju7z7w.css';
import '../../css/f/fqsfltbez.css';
import '../../css/l/lzk98d98b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="rxkj-vbye"/><path class="kl3ju7z7w"/><path class="fqsfltbez"/><path class="lzk98d98b"/></g>`,
		"fallback": "biskit:user-search-2",
	});
}

export default Component;
