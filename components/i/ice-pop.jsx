import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lzd1npoye.css';
import '../../css/x/xufs3lbfy.css';
import '../../css/o/o_sephbhh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lzd1npoye"/><path class="xufs3lbfy"/><path class="o_sephbhh"/></g>`,
		"fallback": "kubai-line:ice-pop",
	});
}

export default Component;
